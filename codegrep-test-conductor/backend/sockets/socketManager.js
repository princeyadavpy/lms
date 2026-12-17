const judge0Service = require('../services/judge0Service');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('Socket connected:', socket.id);

        // Track active Judge0 AbortControllers per socket for Stop Execution
        const activeExecutions = new Map();

        // Join a test room for live monitoring
        socket.on('join_test_room', (testId) => {
            socket.join(`test_${testId}`);
            console.log(`Socket ${socket.id} joined room test_${testId}`);
        });

        // Student updates status (e.g. heartbeat, current question)
        socket.on('student_activity', (data) => {
            const { testId, studentId, status } = data;
            io.to(`test_${testId}`).emit('update_student_status', {
                studentId,
                status,
                timestamp: Date.now(),
            });
        });

        // Real-time collaborative coding on a CodeProject
        socket.on('join_project_room', (projectId) => {
            socket.join(`project_${projectId}`);
        });

        socket.on('code_insert', (data) => {
            const { projectId, diff } = data;
            socket.to(`project_${projectId}`).emit('code_change', diff);
        });

        // ── Real-Time Interactive Terminal Execution via Judge0 ──────────────
        socket.on('terminal:run', async (payload = {}) => {
            const { runId, source_code, language, language_id, stdin = '' } = payload;
            if (!runId) return;

            // Cancel any previous run with same runId
            if (activeExecutions.has(runId)) {
                activeExecutions.get(runId).abort();
            }

            const controller = new AbortController();
            activeExecutions.set(runId, controller);

            try {
                socket.emit('terminal:status', { runId, state: 'compiling' });

                // Brief tick so UI shows Compiling -> Running transition
                const result = await judge0Service.executeCode({
                    source_code,
                    language,
                    language_id,
                    stdin,
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                socket.emit('terminal:status', { runId, state: 'running' });
                socket.emit('terminal:output', {
                    runId,
                    ...result,
                });
                socket.emit('terminal:status', {
                    runId,
                    state: 'finished',
                    status: result.status,
                    time: result.time,
                    memory: result.memory,
                });
            } catch (err) {
                if (controller.signal.aborted || err.name === 'CanceledError' || err.code === 'ERR_CANCELED') {
                    socket.emit('terminal:status', { runId, state: 'stopped' });
                } else {
                    socket.emit('terminal:error', {
                        runId,
                        message: err.response?.data?.message || err.message || 'Execution failed',
                    });
                    socket.emit('terminal:status', { runId, state: 'error' });
                }
            } finally {
                activeExecutions.delete(runId);
            }
        });

        socket.on('terminal:stop', ({ runId } = {}) => {
            if (runId && activeExecutions.has(runId)) {
                activeExecutions.get(runId).abort();
                activeExecutions.delete(runId);
                socket.emit('terminal:status', { runId, state: 'stopped' });
            } else {
                // Abort all active executions for this socket
                for (const [id, ctrl] of activeExecutions.entries()) {
                    ctrl.abort();
                    socket.emit('terminal:status', { runId: id, state: 'stopped' });
                }
                activeExecutions.clear();
            }
        });

        socket.on('disconnect', () => {
            for (const ctrl of activeExecutions.values()) {
                ctrl.abort();
            }
            activeExecutions.clear();
            console.log('Socket disconnected:', socket.id);
        });
    });
};
