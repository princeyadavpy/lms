
import React, { Suspense, useState, useEffect, useContext, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { AuthContext } from '../../contexts/AuthContext';
import CodeEditor from '../../components/CodeEditor';
import InteractiveTerminal from '../../components/InteractiveTerminal';
import { EXEC_STATES, LANGUAGE_OPTIONS, getStarterCode, getDefaultFileName, downloadTextFile } from '../../services/judge0Client';
import LiveCodeDemo from '../../components/LiveCodeDemo';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { COMPANY_LOGO_URL as companyLogo, getSupabaseImageUrl } from '../../utils/supabase/client';
import {
    getUserStorageId,
    getLocalStudentProgress,
    setLocalStudentProgress,
    getLocalLessonNotes,
    setLocalLessonNotes,
} from '../../utils/studentStorage';
import DecisionVisualizer from './python/DecisionVisualizer';
const PythonIntroHistoryVisualizer = React.lazy(() => import('./python/PythonIntroHistoryVisualizer'));
const PythonUniqueFeaturesVisualizer = React.lazy(() => import('./python/PythonUniqueFeaturesVisualizer'));
const Python2VsPython3Visualizer = React.lazy(() => import('./python/Python2VsPython3Visualizer'));
const PythonSetupFirstProgramVisualizer = React.lazy(() => import('./python/PythonSetupFirstProgramVisualizer'));
const PythonSyntaxIndentationVisualizer = React.lazy(() => import('./python/PythonSyntaxIndentationVisualizer'));
const PythonCommentsVisualizer = React.lazy(() => import('./python/PythonCommentsVisualizer'));
const PythonVariablesVisualizer = React.lazy(() => import('./python/PythonVariablesVisualizer'));
const PythonDataTypesNumbersVisualizer = React.lazy(() => import('./python/PythonDataTypesNumbersVisualizer'));
const PythonStringsVisualizer = React.lazy(() => import('./python/PythonStringsVisualizer'));
const PythonBooleansComparisonVisualizer = React.lazy(() => import('./python/PythonBooleansComparisonVisualizer'));
const PythonOperatorsExpressionsVisualizer = React.lazy(() => import('./python/PythonOperatorsExpressionsVisualizer'));
const DsaIntroToProgrammingVisualizer = React.lazy(() => import('./dsa/DsaIntroToProgrammingVisualizer'));
const DsaVariablesTypesOperatorsVisualizer = React.lazy(() => import('./dsa/DsaVariablesTypesOperatorsVisualizer'));
const DsaControlFlowVisualizer = React.lazy(() => import('./dsa/DsaControlFlowVisualizer'));
const DsaFunctionsModularVisualizer = React.lazy(() => import('./dsa/DsaFunctionsModularVisualizer'));
const DsaMemoryPointersVisualizer = React.lazy(() => import('./dsa/DsaMemoryPointersVisualizer'));
const DsaProblemSolvingVisualizer = React.lazy(() => import('./dsa/DsaProblemSolvingVisualizer'));
const DsaArrayProblemSolvingVisualizer = React.lazy(() => import('./dsa/DsaArrayProblemSolvingVisualizer'));
const DsaStringSubseqUniqueVisualizer = React.lazy(() => import('./dsa/DsaStringSubseqUniqueVisualizer'));
const DsaLinkedListAdvancedVisualizer = React.lazy(() => import('./dsa/DsaLinkedListAdvancedVisualizer'));
const DsaAdvancedBacktrackingVisualizer = React.lazy(() => import('./dsa/DsaAdvancedBacktrackingVisualizer'));
const DsaStackUsingQueuesVisualizer = React.lazy(() => import('./dsa/DsaStackUsingQueuesVisualizer'));
const DsaSlidingWindowQueueVisualizer = React.lazy(() => import('./dsa/DsaSlidingWindowQueueVisualizer'));
const DsaMonotonicStackVisualizer = React.lazy(() => import('./dsa/DsaMonotonicStackVisualizer'));
const DsaBoundsInsertMatrixSearchVisualizer = React.lazy(() => import('./dsa/DsaBoundsInsertMatrixSearchVisualizer'));
const DsaBinarySearchAppsVisualizer = React.lazy(() => import('./dsa/DsaBinarySearchAppsVisualizer'));
const DsaMedianSortedArraysVisualizer = React.lazy(() => import('./dsa/DsaMedianSortedArraysVisualizer'));
const DsaBloomFilterVisualizer = React.lazy(() => import('./dsa/DsaBloomFilterVisualizer'));
const DsaTimSortAndBoundsVisualizer = React.lazy(() => import('./dsa/DsaTimSortAndBoundsVisualizer'));
const DsaBstValidationPredSuccVisualizer = React.lazy(() => import('./dsa/DsaBstValidationPredSuccVisualizer'));
const DsaTreeViewsBoundaryVisualizer = React.lazy(() => import('./dsa/DsaTreeViewsBoundaryVisualizer'));
const DsaRootToLeafMaxPathVisualizer = React.lazy(() => import('./dsa/DsaRootToLeafMaxPathVisualizer'));
const DsaHeapIntroArrayVisualizer = React.lazy(() => import('./dsa/DsaHeapIntroArrayVisualizer'));
const DsaHeapOperationsVisualizer = React.lazy(() => import('./dsa/DsaHeapOperationsVisualizer'));
const DsaPriorityQueueVisualizer = React.lazy(() => import('./dsa/DsaPriorityQueueVisualizer'));
const DsaHeapProblemSolvingVisualizer = React.lazy(() => import('./dsa/DsaHeapProblemSolvingVisualizer'));
const DsaBinomialFibonacciHeapVisualizer = React.lazy(() => import('./dsa/DsaBinomialFibonacciHeapVisualizer'));
const DsaDirectedGraphTopoSccVisualizer = React.lazy(() => import('./dsa/DsaDirectedGraphTopoSccVisualizer'));
const DsaGraphIntroTerminologyVisualizer = React.lazy(() => import('./dsa/DsaGraphIntroTerminologyVisualizer'));
const DsaGraphRepresentationVisualizer = React.lazy(() => import('./dsa/DsaGraphRepresentationVisualizer'));
const DsaShortestPathVisualizer = React.lazy(() => import('./dsa/DsaShortestPathVisualizer'));
const DsaMstDsuBridgesVisualizer = React.lazy(() => import('./dsa/DsaMstDsuBridgesVisualizer'));
const DsaGreedyIntroVisualizer = React.lazy(() => import('./dsa/DsaGreedyIntroVisualizer'));
const DsaClassicGreedyVisualizer = React.lazy(() => import('./dsa/DsaClassicGreedyVisualizer'));
const DsaGreedyApplicationsVisualizer = React.lazy(() => import('./dsa/DsaGreedyApplicationsVisualizer'));
const DsaDpIntroMemoTabVisualizer = React.lazy(() => import('./dsa/DsaDpIntroMemoTabVisualizer'));
const DsaOneDimDpVisualizer = React.lazy(() => import('./dsa/DsaOneDimDpVisualizer'));
const DsaTwoDimGridDpVisualizer = React.lazy(() => import('./dsa/DsaTwoDimGridDpVisualizer'));
const DsaKnapsackSubsetDpVisualizer = React.lazy(() => import('./dsa/DsaKnapsackSubsetDpVisualizer'));
const DsaSequenceStringDpVisualizer = React.lazy(() => import('./dsa/DsaSequenceStringDpVisualizer'));
const DsaSequenceStringDpPart2Visualizer = React.lazy(() => import('./dsa/DsaSequenceStringDpPart2Visualizer'));
const DsaAdvancedDpVisualizer = React.lazy(() => import('./dsa/DsaAdvancedDpVisualizer'));
const DsaBalancedTreesVisualizer = React.lazy(() => import('./dsa/DsaBalancedTreesVisualizer'));
const DsaTriePrefixTreeVisualizer = React.lazy(() => import('./dsa/DsaTriePrefixTreeVisualizer'));
const DsaSegmentTreeLazyVisualizer = React.lazy(() => import('./dsa/DsaSegmentTreeLazyVisualizer'));
const DsaFenwickSparseTableVisualizer = React.lazy(() => import('./dsa/DsaFenwickSparseTableVisualizer'));
const DsaSkipListSuffixVisualizer = React.lazy(() => import('./dsa/DsaSkipListSuffixVisualizer'));
const DsaAdvancedTechniquesVisualizer = React.lazy(() => import('./dsa/DsaAdvancedTechniquesVisualizer'));
const DsaNumberTheoryVisualizer = React.lazy(() => import('./dsa/DsaNumberTheoryVisualizer'));
const DsaModularCombinatoricsVisualizer = React.lazy(() => import('./dsa/DsaModularCombinatoricsVisualizer'));
const DsaInductionInvariantsVisualizer = React.lazy(() => import('./dsa/DsaInductionInvariantsVisualizer'));
const DsaComplexityClassesVisualizer = React.lazy(() => import('./dsa/DsaComplexityClassesVisualizer'));
const DsaNetworkFlowVisualizer = React.lazy(() => import('./dsa/DsaNetworkFlowVisualizer'));
import WhileLoopVisualizer from './python/WhileLoopVisualizer';
import ForLoopVisualizer from './python/ForLoopVisualizer';
import LoopControlVisualizer from './python/LoopControlVisualizer';
import ListVisualizer from './python/ListVisualizer';
import CopyTrapVisualizer from './python/CopyTrapVisualizer';
import GeneratorVisualizer from './python/GeneratorVisualizer';
import TupleVisualizer from './python/TupleVisualizer';
import DictHashMapVisualizer from './python/DictHashMapVisualizer';
import DictMethodsVisualizer from './python/DictMethodsVisualizer';
import SetOperationsVisualizer from './python/SetOperationsVisualizer';
import SetTheoryVisualizer from './python/SetTheoryVisualizer';
import FileReadVisualizer from './python/FileReadVisualizer';
import FileWriteVisualizer from './python/FileWriteVisualizer';
import StructuredDataVisualizer from './python/StructuredDataVisualizer';
import PickleBinaryVisualizer from './python/PickleBinaryVisualizer';
import BuiltinFunctionsVisualizer from './python/BuiltinFunctionsVisualizer';
import ArgsKwargsVisualizer from './python/ArgsKwargsVisualizer';
import ScopeLambdaVisualizer from './python/ScopeLambdaVisualizer';
import RecursionDecoratorVisualizer from './python/RecursionDecoratorVisualizer';
import ModulesPackagesVisualizer from './python/ModulesPackagesVisualizer';
import OOPOverviewVisualizer from './python/OOPOverviewVisualizer';
import ConstructorSelfVisualizer from './python/ConstructorSelfVisualizer';
import ClassVsInstanceVarsVisualizer from './python/ClassVsInstanceVarsVisualizer';
import MethodTypesAccessVisualizer from './python/MethodTypesAccessVisualizer';
import InheritancePolymorphismVisualizer from './python/InheritancePolymorphismVisualizer';
import AbstractClassVisualizer from './python/AbstractClassVisualizer';
import ErrorClassificationVisualizer from './python/ErrorClassificationVisualizer';
import TryExceptElseFinallyVisualizer from './python/TryExceptElseFinallyVisualizer';
import StandardExceptionsVisualizer from './python/StandardExceptionsVisualizer';
import CustomExceptionsVisualizer from './python/CustomExceptionsVisualizer';
import RegexSymbolsVisualizer from './python/RegexSymbolsVisualizer';
import MatchSearchFullmatchVisualizer from './python/MatchSearchFullmatchVisualizer';
import FindallSubVisualizer from './python/FindallSubVisualizer';
import GreedyLazyValidationVisualizer from './python/GreedyLazyValidationVisualizer';
import ProcessesVsThreadsGILVisualizer from './python/ProcessesVsThreadsGILVisualizer';
import ThreadingModuleVisualizer from './python/ThreadingModuleVisualizer';
import ThreadSynchronizationVisualizer from './python/ThreadSynchronizationVisualizer';
import SemaphoresQueuesVisualizer from './python/SemaphoresQueuesVisualizer';
import DeadlocksDaemonVisualizer from './python/DeadlocksDaemonVisualizer';
import DatabaseDriversVisualizer from './python/DatabaseDriversVisualizer';
import DatabaseConnectionVisualizer from './python/DatabaseConnectionVisualizer';
import DDLOperationsVisualizer from './python/DDLOperationsVisualizer';
import DMLInsertSQLInjectionVisualizer from './python/DMLInsertSQLInjectionVisualizer';
import ReadQueriesVisualizer from './python/ReadQueriesVisualizer';
import DDLvsDMLSqlite3Visualizer from './python/DDLvsDMLSqlite3Visualizer';
import NumpyIntroArraysVisualizer from './python/NumpyIntroArraysVisualizer';
import NumpyIndexingUfuncsVisualizer from './python/NumpyIndexingUfuncsVisualizer';
import NumpyProcessingFileIOVisualizer from './python/NumpyProcessingFileIOVisualizer';
import PandasSeriesDataFramesVisualizer from './python/PandasSeriesDataFramesVisualizer';
import PandasLocIlocAlignmentVisualizer from './python/PandasLocIlocAlignmentVisualizer';
import PandasStatsGroupbyMissingVisualizer from './python/PandasStatsGroupbyMissingVisualizer';
import MatplotlibVisualAnalyticsVisualizer from './python/MatplotlibVisualAnalyticsVisualizer';
import StudentResultsProjectVisualizer from './python/StudentResultsProjectVisualizer';
import CTokensVisualizer from './c/CTokensVisualizer';
import CControlVisualizer from './c/CControlVisualizer';
import CLoopVisualizer from './c/CLoopVisualizer';
import CArraysStringsVisualizer from './c/CArraysStringsVisualizer';
import CFunctionsVisualizer from './c/CFunctionsVisualizer';
import CPointersVisualizer from './c/CPointersVisualizer';
import CStructUnionVisualizer from './c/CStructUnionVisualizer';
import CFileHandlingVisualizer from './c/CFileHandlingVisualizer';
import CDynamicMemoryVisualizer from './c/CDynamicMemoryVisualizer';
import CStoragePreprocessorVisualizer from './c/CStoragePreprocessorVisualizer';
import CppIntroVisualizer from './cpp/CppIntroVisualizer';
import CppProgramStructureVisualizer from './cpp/CppProgramStructureVisualizer';
import CppExecutionDebugVisualizer from './cpp/CppExecutionDebugVisualizer';
import CppOopFoundationsVisualizer from './cpp/CppOopFoundationsVisualizer';
import CppOopFeaturesVisualizer from './cpp/CppOopFeaturesVisualizer';
import CppKeywordsIdentifiersVisualizer from './cpp/CppKeywordsIdentifiersVisualizer';
import CppVariablesVisualizer from './cpp/CppVariablesVisualizer';
import CppDataTypesVisualizer from './cpp/CppDataTypesVisualizer';
import CppConstantsVisualizer from './cpp/CppConstantsVisualizer';
import CppOperatorsVisualizer from './cpp/CppOperatorsVisualizer';
import CppOperatorPrecedenceVisualizer from './cpp/CppOperatorPrecedenceVisualizer';
import CppScopeLifetimeVisualizer from './cpp/CppScopeLifetimeVisualizer';
import CppStructUnionEnumVisualizer from './cpp/CppStructUnionEnumVisualizer';
import CppConditionalsVisualizer from './cpp/CppConditionalsVisualizer';
import CppForLoopVisualizer from './cpp/CppForLoopVisualizer';
import CppWhileDoWhileVisualizer from './cpp/CppWhileDoWhileVisualizer';
import CppIncrementDecrementVisualizer from './cpp/CppIncrementDecrementVisualizer';
import CppIoCastTernaryVisualizer from './cpp/CppIoCastTernaryVisualizer';
import CppPatternsMathLoopsVisualizer from './cpp/CppPatternsMathLoopsVisualizer';
import CppArraysVisualizer from './cpp/CppArraysVisualizer';
import CppStringsVisualizer from './cpp/CppStringsVisualizer';
import CppPointersVisualizer from './cpp/CppPointersVisualizer';
import CppSmartPointersVisualizer from './cpp/CppSmartPointersVisualizer';
import CppCallReturnByRefVisualizer from './cpp/CppCallReturnByRefVisualizer';
import CppOverloadingDefaultArgsVisualizer from './cpp/CppOverloadingDefaultArgsVisualizer';
import CppInlineFunctionVisualizer from './cpp/CppInlineFunctionVisualizer';
import CppRecursionLambdaVisualizer from './cpp/CppRecursionLambdaVisualizer';
import CppClassesAccessSpecifiersVisualizer from './cpp/CppClassesAccessSpecifiersVisualizer';
import CppDataMembersFunctionsVisualizer from './cpp/CppDataMembersFunctionsVisualizer';
import CppArrayOfObjectsVisualizer from './cpp/CppArrayOfObjectsVisualizer';
import CppStaticMembersVisualizer from './cpp/CppStaticMembersVisualizer';
import CppFriendFunctionsVisualizer from './cpp/CppFriendFunctionsVisualizer';
import CppManagingConsoleIoVisualizer from './cpp/CppManagingConsoleIoVisualizer';
import CppStreamClassesVisualizer from './cpp/CppStreamClassesVisualizer';
import CppFormattedUnformattedIoVisualizer from './cpp/CppFormattedUnformattedIoVisualizer';
import CppManipulatorsVisualizer from './cpp/CppManipulatorsVisualizer';
import CppConstructorConceptVisualizer from './cpp/CppConstructorConceptVisualizer';
import CppConstructorTypesVisualizer from './cpp/CppConstructorTypesVisualizer';
import CppNewDeleteMemoryVisualizer from './cpp/CppNewDeleteMemoryVisualizer';
import CppDestructorUsageVisualizer from './cpp/CppDestructorUsageVisualizer';
import CppOperatorOverloadingVisualizer from './cpp/CppOperatorOverloadingVisualizer';
import CppFriendOperatorOverloadingVisualizer from './cpp/CppFriendOperatorOverloadingVisualizer';
import CppInheritanceTypesVisualizer from './cpp/CppInheritanceTypesVisualizer';
import CppVirtualAbstractBaseVisualizer from './cpp/CppVirtualAbstractBaseVisualizer';
import CppDerivedConstructorDestructorVisualizer from './cpp/CppDerivedConstructorDestructorVisualizer';
import CppVirtualFunctionsVisualizer from './cpp/CppVirtualFunctionsVisualizer';
import CppIntroOOPVisualizer from './cpp/CppIntroOOPVisualizer';
import CppControlBasicsVisualizer from './cpp/CppControlBasicsVisualizer';
import CppTokensVisualizer from './cpp/CppTokensVisualizer';
import CppClassesObjectsVisualizer from './cpp/CppClassesObjectsVisualizer';
import CppFunctionsVisualizer from './cpp/CppFunctionsVisualizer';
import CppConstructorsVisualizer from './cpp/CppConstructorsVisualizer';
import CppInheritanceVisualizer from './cpp/CppInheritanceVisualizer';
import CppFileHandlingVisualizer from './cpp/CppFileHandlingVisualizer';
const CppFileOperationsVisualizer = React.lazy(() => import('./cpp/CppFileOperationsVisualizer'));
const CppFilePointerVisualizer = React.lazy(() => import('./cpp/CppFilePointerVisualizer'));
const CppRandomAccessUpdateVisualizer = React.lazy(() => import('./cpp/CppRandomAccessUpdateVisualizer'));
const CppExceptionClassesVisualizer = React.lazy(() => import('./cpp/CppExceptionClassesVisualizer'));
const CppTryCatchVisualizer = React.lazy(() => import('./cpp/CppTryCatchVisualizer'));
const CppThrowKeywordVisualizer = React.lazy(() => import('./cpp/CppThrowKeywordVisualizer'));
const CppTemplatesGenericVisualizer = React.lazy(() => import('./cpp/CppTemplatesGenericVisualizer'));
const CppSequenceContainersVisualizer = React.lazy(() => import('./cpp/CppSequenceContainersVisualizer'));
const CppAssociativeHashAdaptersVisualizer = React.lazy(() => import('./cpp/CppAssociativeHashAdaptersVisualizer'));
const CppIteratorsAlgorithmsVisualizer = React.lazy(() => import('./cpp/CppIteratorsAlgorithmsVisualizer'));
const CppModernFeaturesVisualizer = React.lazy(() => import('./cpp/CppModernFeaturesVisualizer'));
import CppExceptionHandlingVisualizer from './cpp/CppExceptionHandlingVisualizer';
import CppArraysPointersVisualizer from './cpp/CppArraysPointersVisualizer';
import CppTemplatesSTLVisualizer from './cpp/CppTemplatesSTLVisualizer';
import CompanyQuestionsTab from './CompanyQuestionsTab';
import { getQuestionsForCourseAndModule } from '../../data/interviewQuestions';
import {
    DSAVisualizer,
    MachineLearningVisualizer,
    DeepLearningVisualizer,
    GenerativeAIVisualizer,
    AgenticAIVisualizer,
    CSystemsVisualizer,
    ModernCppVisualizer,
    JavaEnterpriseVisualizer
} from './courseWise/CourseWiseVisualizer';
import { getCourseWiseDefaultCurriculum } from './courseWise/courseWiseDefaults';
import { getCppEnrichmentForLesson } from './courseWise/cppEnrichedData';
import { getPythonEnrichmentForLesson } from './courseWise/pythonEnrichedData';
import { getCEnrichmentForLesson } from './courseWise/cEnrichedData';
import { getDsaEnrichmentForLesson } from './courseWise/dsaEnrichedData';
import { resolveDsaVisualizerTarget } from './dsa/DsaVisualizerContext';
import {
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    CheckCircle2,
    Lock,
    BookOpen,
    Sparkles,
    HelpCircle,
    Briefcase,
    Code2,
    Volume2,
    VolumeX,
    Play,
    PlayCircle,
    Check,
    AlertCircle,
    ArrowRight,
    Terminal,
    RefreshCw,
    Menu,
    Pin,
    X,
    Search,
    PanelLeftOpen,
    PanelLeftClose,
    Shield,
    ShieldAlert,
    Clock,
    Flag,
    Maximize2,
    Minimize2,
    RotateCcw,
    Award,
    Printer,
    FileText,
    Square,
    Download
} from 'lucide-react';

class VisualizerErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }
    componentDidCatch(error, errorInfo) {
        console.error("Visualizer Error caught by Boundary:", error, errorInfo);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="p-5 bg-white border border-rose-200 rounded-2xl shadow-xs text-center space-y-4 my-4 animate-fadeIn">
                    <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-slate-800">Visualizer Error</h3>
                        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto font-mono">
                            {this.state.error?.message || "An unexpected error occurred while rendering this interactive visualizer."}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => this.setState({ hasError: false, error: null })}
                        className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Reload Visualizer</span>
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

// Comprehensive, robust markdown parser for lesson contents in light LMS theme
const renderMarkdownContent = (raw) => {
    if (!raw) return '<p class="text-slate-500 italic">Lesson contents are loading or not populated yet.</p>';

    const escapeHtml = (str) => {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };

    const formatMathExpr = (expr) => {
        let m = String(expr)
            // Recover control chars created by unescaped \f (\frac), \t (\times, \Theta, \text), \r (\rightarrow)
            .replace(/\x0crac/g, '\\frac')
            .replace(/\trac/g, '\\frac')
            .replace(/\t(?=[a-zA-Z])/g, '\\t')
            .replace(/\r(?=[a-zA-Z])/g, '\\r')
            // Fractions: \frac{a}{b} -> (a)/(b) or a/b
            .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, (_, num, den) => `${num}/${den}`)
            // Greek & math symbols
            .replace(/\\Theta/g, 'Θ')
            .replace(/\\Omega/g, 'Ω')
            .replace(/\\Sigma/g, 'Σ')
            .replace(/\\alpha/g, 'α')
            .replace(/\\beta/g, 'β')
            .replace(/\\theta/g, 'θ')
            .replace(/\\times/g, '×')
            .replace(/\\cdot/g, '·')
            .replace(/\\rightarrow|\\to/g, '→')
            .replace(/\\leftarrow/g, '←')
            .replace(/\\le(?:q)?/g, '≤')
            .replace(/\\ge(?:q)?/g, '≥')
            .replace(/\\ne(?:q)?/g, '≠')
            .replace(/\\approx/g, '≈')
            .replace(/\\infty/g, '∞')
            .replace(/\\sum/g, '∑')
            .replace(/\\log/g, 'log')
            .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
            .replace(/\\text\{([^}]*)\}/g, '$1')
            .replace(/\\mathrm\{([^}]*)\}/g, '$1')
            .replace(/\\mathbf\{([^}]*)\}/g, '$1')
            .replace(/\\,/g, ' ')
            // Superscripts and subscripts
            .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
            .replace(/\^([0-9a-zA-Z]+)/g, '<sup>$1</sup>')
            .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
            .replace(/_([0-9a-zA-Z]+)/g, '<sub>$1</sub>');
        return `<span class="font-mono text-[0.9em] font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] px-1.5 py-0.5 rounded">${m}</span>`;
    };

    const formatInline = (text) => {
        let t = text;
        // Inline code (`code`) — protect first so $ inside code is untouched
        const codePlaceholders = [];
        t = t.replace(/`([^`]+)`/g, (_, code) => {
            const idx = codePlaceholders.length;
            codePlaceholders.push(`<code class="px-1.5 py-0.5 rounded bg-[var(--color-accent-soft)] text-[var(--primary)] font-mono text-[0.88em] border border-[var(--border)] font-semibold">${escapeHtml(code)}</code>`);
            return `@@CODE_${idx}@@`;
        });
        // Display/Inline math ($...$ or $$...$$)
        t = t.replace(/\$\$([^$\n]+?)\$\$/g, (_, expr) => formatMathExpr(expr));
        t = t.replace(/\$([^$\n]+?)\$/g, (full, expr) => {
            // Skip currency like "$100" if somehow paired or single
            if (/^\d[\d,.]*\s/.test(expr)) return full;
            return formatMathExpr(expr);
        });
        // Bold (**text**)
        t = t.replace(/\*\*(.*?)\*\*/g, '<strong class="text-[var(--text-heading)] font-bold">$1</strong>');
        // Italics (*text*)
        t = t.replace(/\*(.*?)\*/g, '<em class="text-[var(--text-body)] italic">$1</em>');
        // Restore protected inline code
        t = t.replace(/@@CODE_(\d+)@@/g, (_, idx) => codePlaceholders[Number(idx)] || '');
        return t;
    };

    const tokenizePythonLine = (line, lang = 'python') => {
        const isPy = String(lang || 'python').toLowerCase().startsWith('py');
        const tokenRegex = isPy
            ? /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(def|class|return|if|elif|else|while|for|in|import|from|as|try|except|finally|raise|yield|with|assert|break|continue|pass|lambda|True|False|None)\b|\b(print|len|range|int|str|float|list|dict|set|tuple|sum|max|min|round|abs|type|id|open|zip|enumerate|input|isinstance)\b|\b(\d+(?:\.\d+)?)\b/g
            : /(\/\/.*$|\/\*[\s\S]*?\*\/|^\s*#\s*(?:include|define|ifdef|ifndef|endif|pragma).*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(int|void|char|float|double|long|short|unsigned|signed|bool|auto|const|static|struct|class|public|private|protected|virtual|override|template|typename|namespace|using|return|if|else|switch|case|default|for|while|do|break|continue|new|delete|nullptr|true|false|sizeof|typedef|enum|throw|try|catch|final|extends|implements|import|let|var|function|async|await)\b|\b(printf|scanf|malloc|calloc|realloc|free|cout|cin|endl|vector|string|stack|queue|map|set|std|System|out|println|console|log)\b|\b(\d+(?:\.\d+)?)\b/g;

        let lastIndex = 0;
        let out = '';
        let match;

        while ((match = tokenRegex.exec(line)) !== null) {
            if (match.index > lastIndex) {
                out += escapeHtml(line.slice(lastIndex, match.index));
            }

            const [full, comment, str, kw, builtin, num] = match;
            if (comment) {
                out += `<span class="text-slate-500 dark:text-slate-400 italic">${escapeHtml(comment)}</span>`;
            } else if (str) {
                out += `<span class="text-emerald-700 dark:text-emerald-300 font-medium">${escapeHtml(str)}</span>`;
            } else if (kw) {
                out += `<span class="text-purple-700 dark:text-purple-400 font-bold">${kw}</span>`;
            } else if (builtin) {
                out += `<span class="text-[var(--blue)] font-semibold">${builtin}</span>`;
            } else if (num) {
                out += `<span class="text-amber-700 dark:text-amber-300 font-medium">${num}</span>`;
            }
            lastIndex = tokenRegex.lastIndex;
        }

        if (lastIndex < line.length) {
            out += escapeHtml(line.slice(lastIndex));
        }

        return out;
    };

    const highlightCodeSyntax = (rawCode, lang = 'python') => {
        const codeLines = rawCode.split('\n');
        return codeLines.map((line, idx) => {
            const lineNum = idx + 1;
            const tokenizedHtml = tokenizePythonLine(line, lang);

            return `
                <div class="lesson-code-line flex items-start hover:bg-[var(--bg-surface)]/70 px-3 leading-[1.65]" style="font-size:var(--course-code-size)">
                    <span class="w-8 shrink-0 text-right select-none text-[var(--text-muted)] opacity-70 pr-3 font-mono" style="font-size:var(--course-gutter-size)">${lineNum}</span>
                    <span class="text-[var(--text-heading)] flex-1 whitespace-pre font-mono">${tokenizedHtml || '&nbsp;'}</span>
                </div>
            `;
        }).join('');
    };

    const lines = raw.split('\n');
    const result = [];
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        // 1. Fenced Code Block (```lang ... ```)
        if (trimmed.startsWith('```')) {
            const lang = trimmed.replace(/^```/, '').trim() || 'python';
            const codeLines = [];
            i++;
            while (i < lines.length && !lines[i].trim().startsWith('```')) {
                codeLines.push(lines[i]);
                i++;
            }
            if (i < lines.length) i++; // consume closing ```

            const rawCode = codeLines.join('\n');
            const lowerLang = lang.toLowerCase();
            const hasBoxChars = /[┌┐└┘├┤┬┴┼─│▼▲◄►]/.test(rawCode);
            const isOutputBlock = ['text', 'plaintext', 'output', 'console'].includes(lowerLang) && !hasBoxChars;
            const isDiagramBlock =
                ['diagram', 'flow', 'flowchart', 'ascii'].includes(lowerLang) ||
                hasBoxChars;

            if (isOutputBlock) {
                result.push(`
                    <div class="my-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-2xs overflow-hidden select-text">
                        <div class="px-4 py-2 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex items-center justify-between">
                            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                                Expected Output
                            </span>
                            <span class="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Console</span>
                        </div>
                        <div class="p-3.5 sm:p-4 overflow-x-auto bg-[var(--bg-surface)]">
                            <pre class="font-mono leading-[1.65] text-[var(--text-heading)] whitespace-pre m-0" style="font-size:var(--course-code-size)">${escapeHtml(rawCode)}</pre>
                        </div>
                    </div>
                `);
                continue;
            }

            if (isDiagramBlock) {
                result.push(`
                    <div class="my-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-2xs overflow-hidden select-text">
                        <div class="px-4 py-2 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex items-center justify-between">
                            <span class="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-[#6EE7E7] flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#339999] inline-block"></span>
                                Visual Flow &amp; Concept Diagram
                            </span>
                            <span class="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Diagram</span>
                        </div>
                        <div class="p-4 sm:p-5 overflow-x-auto bg-[var(--bg-surface)]">
                            <pre class="font-mono leading-[1.65] text-[var(--text-heading)] whitespace-pre m-0" style="font-size:var(--course-code-size)">${escapeHtml(rawCode)}</pre>
                        </div>
                    </div>
                `);
                continue;
            }

            const highlightedHtml = highlightCodeSyntax(rawCode, lang);
            const encodedCode = encodeURIComponent(rawCode);

            result.push(`
                <div class="lesson-code-block my-5 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-heading)] shadow-[var(--shadow-card)] select-text">
                    <!-- IDE Window Header -->
                    <div class="px-4 py-2.5 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
                        <div class="flex items-center gap-2">
                            <!-- macOS Window Dots -->
                            <div class="flex items-center gap-1.5 mr-2">
                                <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
                                <span class="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
                                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                            </div>
                            <span class="text-[10px] uppercase font-bold text-[var(--primary)] bg-[var(--color-accent-soft)] px-2 py-0.5 rounded border border-[var(--border)] font-mono tracking-wider">${escapeHtml(lang)}</span>
                        </div>
                        <button
                            type="button"
                            data-copy-code="${encodedCode}"
                            onclick="(function(btn){var code=decodeURIComponent(btn.getAttribute('data-copy-code')||'');if(navigator.clipboard){navigator.clipboard.writeText(code);}var orig=btn.innerText;btn.innerText='Copied';btn.style.color='#10b981';setTimeout(function(){btn.innerText=orig;btn.style.color='';},1500);})(this)"
                            class="px-2.5 py-1 rounded-md text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                            aria-label="Copy code"
                        >Copy</button>
                    </div>
                    <!-- Code Body with Gutter -->
                    <div class="py-3 overflow-x-auto select-text">
                        ${highlightedHtml}
                    </div>
                </div>
            `);
            continue;
        }

        // 2. Markdown Table (| col1 | col2 |)
        if (trimmed.startsWith('|') && trimmed.endsWith('|') && i + 1 < lines.length && lines[i + 1].trim().includes('---')) {
            const headerCells = trimmed.split('|').slice(1, -1).map(c => c.trim());
            i += 2; // skip header and separator row

            const rowCellsList = [];
            while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
                const cells = lines[i].trim().split('|').slice(1, -1).map(c => c.trim());
                rowCellsList.push(cells);
                i++;
            }

            const theadHtml = headerCells.map(h => `<th style="padding:8px 12px;font-weight:700;font-size:var(--course-table-size);text-align:left;border-bottom:1.5px solid var(--border-subtle);background:var(--bg-surface);color:var(--text-heading);white-space:nowrap;letter-spacing:0.01em;">${formatInline(h)}</th>`).join('');
            const tbodyHtml = rowCellsList.map((row) => {
                const tds = row.map((cell, cIdx) => `<td style="padding:7px 12px;font-size:var(--course-table-size);border-bottom:1px solid var(--border-subtle);color:var(--text-body);vertical-align:middle;line-height:1.55;${cIdx === 0 ? 'font-weight:600;color:var(--text-heading);' : ''}">${formatInline(cell)}</td>`).join('');
                return `<tr style="transition:background 0.15s;" onmouseover="this.style.background='var(--color-accent-soft)'" onmouseout="this.style.background=''">${tds}</tr>`;
            }).join('');

            result.push(`
                <div style="margin:14px 0;overflow-x:auto;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-surface);box-shadow:var(--shadow-card);">
                    <table style="width:100%;border-collapse:collapse;font-family:var(--font-primary);font-size:var(--course-table-size);">
                        <thead><tr>${theadHtml}</tr></thead>
                        <tbody>${tbodyHtml}</tbody>
                    </table>
                </div>
            `);
            continue;
        }

        // 3. Blockquote / Alert (> note)
        if (trimmed.startsWith('>')) {
            const quoteLines = [];
            while (i < lines.length && lines[i].trim().startsWith('>')) {
                quoteLines.push(lines[i].trim().replace(/^>\s*/, ''));
                i++;
            }
            const quoteText = quoteLines.map(ql => formatInline(ql)).join(' ');
            result.push(`
                <div class="my-4 p-4 rounded-xl bg-[var(--color-accent-soft)] border-l-4 border-[var(--primary)] text-[var(--text-body)] leading-[1.7] space-y-1.5" style="font-size:var(--course-body-size)">
                    <p class="font-normal m-0">${quoteText}</p>
                </div>
            `);
            continue;
        }

        // 3b. Horizontal Rule (---)
        if (trimmed === '---' || trimmed === '***') {
            result.push('<hr class="my-6 border-t border-[var(--border-subtle)]" />');
            i++;
            continue;
        }

        // 3c. Standalone Markdown Image (![alt](src))
        const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (imgMatch) {
            const altText = imgMatch[1] || 'Diagram';
            const rawSrc = imgMatch[2].trim();
            const basePrefix = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
            const localSrc = rawSrc.startsWith('/') ? `${basePrefix}${rawSrc}` : rawSrc;
            const resolvedSrc = rawSrc.startsWith('/images/') ? getSupabaseImageUrl(rawSrc) : localSrc;
            const isFirstLessonImage = !result.some(item => item.includes('data-lesson-image="true"'));
            const imgSizeClasses = 'w-auto max-w-full sm:max-w-[520px] lg:max-w-[580px] max-h-[360px]';
            result.push(`
                <div class="my-4 flex flex-col items-center justify-center">
                    <div class="inline-flex flex-col items-center max-w-full">
                        <img
                            src="${escapeHtml(resolvedSrc)}"
                            data-local-src="${escapeHtml(localSrc)}"
                            alt="${escapeHtml(altText)}"
                            data-lesson-image="true"
                            title="Click to view full size"
                            loading="eager"
                            fetchpriority="${isFirstLessonImage ? 'high' : 'low'}"
                            decoding="async"
                            onload="this.classList.remove('opacity-0')"
                            class="${imgSizeClasses} min-h-[160px] h-auto object-contain rounded-lg cursor-zoom-in opacity-0 transition-opacity duration-300 hover:scale-[1.005] bg-[var(--bg-elevated)]"
                            onerror="if(!this.dataset.localTried && this.dataset.localSrc && this.src !== this.dataset.localSrc){this.dataset.localTried='1';this.src=this.dataset.localSrc;return;} this.parentElement.style.display='none'; if(this.parentElement.nextElementSibling) this.parentElement.nextElementSibling.style.display='flex';"
                        />
                        <span class="mt-2 text-[11px] font-medium text-[#577075] text-center">
                            ${escapeHtml(altText)} <span class="opacity-75">• Click to zoom</span>
                        </span>
                    </div>
                    <div style="display:none" class="w-full max-w-2xl py-4 px-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex-col items-center justify-center text-center gap-1.5">
                        <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--color-primary)]/12 text-[var(--color-primary)]">Visual Concept</span>
                        <span class="text-xs font-bold text-[var(--text-heading)]">${escapeHtml(altText)}</span>
                        <span class="text-[11px] text-[var(--text-muted)]">Diagram preview is currently unavailable in offline mode.</span>
                    </div>
                </div>
            `);
            i++;
            continue;
        }

        // 4. Headings (Unified Modular Scale)
        if (trimmed.startsWith('###### ')) {
            result.push(`<h6 class="font-heading font-bold text-[var(--text-heading)] mt-4 mb-1.5 tracking-tight leading-[1.45]" style="font-size:var(--course-h5-size)">${formatInline(trimmed.slice(7))}</h6>`);
            i++;
            continue;
        }
        if (trimmed.startsWith('##### ')) {
            result.push(`<h5 class="font-heading font-bold text-[var(--text-heading)] mt-4 mb-1.5 tracking-tight leading-[1.45]" style="font-size:var(--course-h5-size)">${formatInline(trimmed.slice(6))}</h5>`);
            i++;
            continue;
        }
        if (trimmed.startsWith('### ')) {
            result.push(`<h3 class="font-heading font-bold text-[var(--text-heading)] mt-5 mb-1.5 tracking-tight leading-[1.35]" style="font-size:var(--course-h3-size)">${formatInline(trimmed.slice(4))}</h3>`);
            i++;
            continue;
        }
        if (trimmed.startsWith('#### ')) {
            result.push(`<h4 class="font-heading font-bold text-[var(--text-heading)] mt-4 mb-1.5 tracking-tight leading-[1.4]" style="font-size:var(--course-h4-size)">${formatInline(trimmed.slice(5))}</h4>`);
            i++;
            continue;
        }
        if (trimmed.startsWith('## ')) {
            const headingText = trimmed.slice(3);
            const headingId = headingText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            result.push(`<h2 id="${headingId}" class="font-heading font-extrabold text-[var(--text-heading)] mt-7 mb-2.5 tracking-tight leading-[1.3] scroll-mt-36" style="font-size:var(--course-h2-size)">${formatInline(headingText)}</h2>`);
            i++;
            continue;
        }
        if (trimmed.startsWith('# ')) {
            result.push(`<h1 class="font-heading font-black text-[var(--text-heading)] mt-4 mb-3 tracking-tight leading-[1.25]" style="font-size:var(--course-h1-size)">${formatInline(trimmed.slice(2))}</h1>`);
            i++;
            continue;
        }

        // 5. Unordered List (- or *)
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            const listItems = [];
            while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))) {
                listItems.push(lines[i].trim().replace(/^[-*]\s+/, ''));
                i++;
            }
            const lis = listItems.map(item => `<li class="leading-[1.6] pl-1">${formatInline(item)}</li>`).join('');
            result.push(`<ul class="space-y-1 my-2 ml-5 list-disc text-[var(--text-body)] marker:text-[var(--color-primary)] dark:marker:text-[#5CC4C4]" style="font-size:var(--course-body-size)">${lis}</ul>`);
            continue;
        }

        // 6. Ordered List (1. 2. 3.)
        if (/^\d+\.\s+/.test(trimmed)) {
            const listItems = [];
            while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
                listItems.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
                i++;
            }
            const lis = listItems.map(item => `<li class="leading-[1.6] pl-1">${formatInline(item)}</li>`).join('');
            result.push(`<ol class="space-y-1 my-2 ml-5 list-decimal text-[var(--text-body)] font-medium" style="font-size:var(--course-body-size)">${lis}</ol>`);
            continue;
        }

        // 7. Empty line (no extra spacer div; elements already have balanced margins)
        if (trimmed === '') {
            i++;
            continue;
        }

        // 8. Regular paragraph / definition
        result.push(`<p class="text-[var(--text-body)] leading-[1.6] font-normal my-1.5" style="font-size:var(--course-body-size)">${formatInline(trimmed)}</p>`);
        i++;
    }

    return result.join('');
};

// Topic-aware ASCII architectural conceptual flow diagram
const getTopicDiagram = (lesson, activeMod) => {
    if (lesson?.aiSummary?.conceptualDiagram) {
        return lesson.aiSummary.conceptualDiagram;
    }
    const title = (lesson?.title || '').toLowerCase();
    const modTitle = (activeMod?.title || '').toLowerCase();

    if (modTitle.includes('control') || title.includes('if') || title.includes('loop') || title.includes('while') || title.includes('for') || title.includes('break')) {
        return `[ Start: Code Execution ]
       │
       ▼
 ┌───────────────┐        True
 │ Condition     │ ─────────────────► [ Execute Branch / Loop Body ]
 │ Evaluation    │                             │
 └───────────────┘                             ▼
       │ False                      [ Update State / Counter ]
       ▼                                       │
 [ Else / Next Statement ] <───────────────────┘`;
    }

    if (modTitle.includes('list') || modTitle.includes('tuple') || title.includes('list') || title.includes('tuple') || title.includes('range')) {
        return `[ Python List: Dynamic Array Buffer in Memory ]
  Index:     [ 0 ]       [ 1 ]       [ 2 ]       [ 3 ]
  Pointer:   0x10A       0x11B       0x12C       0x13D
               │           │           │           │
               ▼           ▼           ▼           ▼
  Object:  "Python"      42        3.14       True`;
    }

    if (modTitle.includes('dict') || modTitle.includes('set') || title.includes('dict') || title.includes('set')) {
        return `[ Dictionary Hash Table: O(1) Key-Value Mapping ]
  Key: "user" ───► hash("user") ───► [ Hash Bucket #4 ]
                                             │
                                             ▼
                                    ("user", "Asha")`;
    }

    if (modTitle.includes('io') || modTitle.includes('input') || title.includes('file') || title.includes('csv') || title.includes('json')) {
        return `[ File I/O with Context Manager (with open()) ]
  Python Runtime ──with open()──► [ OS File Descriptor ]
                                         │
                                         ▼ read() / write()
                                  [ Disk Storage ]
                                         │
  Auto __exit__() Cleanup <──────────────┘`;
    }

    if (modTitle.includes('function') || title.includes('function') || title.includes('lambda') || title.includes('scope')) {
        return `[ LEGB Scope Resolution Pipeline ]
  Local ──► Enclosing (Closure) ──► Global (__main__) ──► Built-in (len, print)
       │
       ▼ [ Activation Frame on Call Stack ]
         - Parameters & Local Variables
         - Return value pushed to caller`;
    }

    if (modTitle.includes('object') || modTitle.includes('class') || title.includes('oop') || title.includes('class')) {
        return `[ Class Blueprint: Person ]
       │
       ├─► __init__(self, name)
       └─► speak(self)
             │  instantiate
             ▼
[ Instance: p1 = Person("Alex") ]
  self.__dict__ = { "name": "Alex" }  ──► methods bound via MRO`;
    }

    if (modTitle.includes('exception') || title.includes('exception') || title.includes('try')) {
        return `[ try Block: Protected Execution ]
       │
       ├── Normal Flow ──────────────► [ else Block ]
       │                                     │
       └── Exception Raised ─────────► [ except Handler ]
                                             │
                                             ▼
                                     [ finally Block (Always Runs) ]`;
    }

    if (modTitle.includes('thread') || title.includes('thread') || title.includes('gil')) {
        return `[ CPython Multithreading & The Global Interpreter Lock (GIL) ]
  Thread 1: [ Bytecode Execution ] ───► Release GIL ───► Waiting
                                                            │
  Thread 2: Waiting ──────────────────► Acquire GIL ───► [ Bytecode Execution ]`;
    }

    if (modTitle.includes('database') || title.includes('sql') || title.includes('sqlite')) {
        return `[ Python DB-API 2.0 Connection Architecture ]
  Python App ──► connect() ──► [ Connection Pool ]
                                     │
                                     ▼ cursor()
                               [ Cursor Buffer ] ──► SQL Query ──► [ Database Server ]
                                     │
                                     ▼ fetchall()
                               Result Rows`;
    }

    if (modTitle.includes('data') || title.includes('numpy') || title.includes('pandas') || title.includes('matplotlib')) {
        return `[ Data Science Pipeline ]
  CSV / Raw Data ──► [ Pandas DataFrame ] ──Vectorized Ops──► [ NumPy ndarray ]
                                                                     │
                                                                     ▼ plot()
                                                            [ Visual Chart ]`;
    }

    return `[ Memory Model: Reference Pointer Binding ]
  Variable Name: "name" ──( Pointer Reference )──► Heap Object: "HiGen Labs"
  Variable Name: "count" ──( Pointer Reference )──► Heap Object: 100 (int)`;
};

const CourseLearningView = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const userStorageId = getUserStorageId(user);

    const [curriculum, setCurriculum] = useState(null);
    const [activeModule, setActiveModule] = useState(null);
    const [activeLesson, setActiveLesson] = useState(null);
    const [activeTab, setActiveTab] = useState('content'); // 'content' | 'visualizer' | 'summarize' | 'quiz' | 'assessment' | 'code'

    const [loading, setLoading] = useState(true);
    const [contentLoading, setContentLoading] = useState(false);
    const [lockedNotice, setLockedNotice] = useState(null);
    const [accessDenied, setAccessDenied] = useState(false);
    const [expandedModuleIds, setExpandedModuleIds] = useState(new Set());
    const [sidebarOpen, setSidebarOpen] = useState(() => {
        if (typeof window === 'undefined') return false;
        const saved = localStorage.getItem('higen_learning_sidebar');
        if (saved !== null) return saved === 'open' && window.innerWidth >= 1024;
        return window.innerWidth >= 1024;
    });
    const [sidebarSearch, setSidebarSearch] = useState('');

    // Scroll & real-time topic completion refs
    const mainScrollRef = useRef(null);
    const triggeredLessons = useRef(new Set());
    const [completionToast, setCompletionToast] = useState(null);
    const [focusedImage, setFocusedImage] = useState(null);

    useEffect(() => {
        if (!focusedImage) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setFocusedImage(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [focusedImage]);

    const toggleSidebar = (forceState) => {
        setSidebarOpen(prev => {
            const next = typeof forceState === 'boolean' ? forceState : !prev;
            try {
                if (window.innerWidth >= 1024) {
                    localStorage.setItem('higen_learning_sidebar', next ? 'open' : 'collapsed');
                }
            } catch { /* ignore */ }
            return next;
        });
    };

    const toggleModuleExpand = (modId) => {
        const idStr = modId.toString();
        setExpandedModuleIds(prev => {
            const next = new Set(prev);
            if (next.has(idStr)) next.delete(idStr);
            else next.add(idStr);
            return next;
        });
    };

    const toggleAllModules = () => {
        if (!curriculum?.modules) return;
        if (expandedModuleIds.size === curriculum.modules.length) {
            setExpandedModuleIds(new Set());
        } else {
            setExpandedModuleIds(new Set(curriculum.modules.map(m => m._id.toString())));
        }
    };

    // Audio TTS state
    const [isSpeaking, setIsSpeaking] = useState(false);

    // Personal Study Notes state (persisted in localStorage per lesson)
    const [lessonNote, setLessonNote] = useState('');
    const [noteSavedAt, setNoteSavedAt] = useState(null);

    // Interactive Code Playground State (Tab 5)
    const [playgroundCode, setPlaygroundCode] = useState('# Write Python code to experiment with this lesson\nname = "Pranshu Pathak"\nage = 20\nprint(f"Hello, {name}! Age: {age}")\n');
    const [playgroundLang, setPlaygroundLang] = useState('python');
    const [playgroundExecState, setPlaygroundExecState] = useState(EXEC_STATES.IDLE);
    const playgroundTerminalRef = useRef(null);
    const executingCode = playgroundExecState === EXEC_STATES.LOADING || playgroundExecState === EXEC_STATES.RUNNING;

    // Quiz & Exam State (Tab 3)
    const [quizData, setQuizData] = useState(null);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [quizResult, setQuizResult] = useState(null);
    const [submittingQuiz, setSubmittingQuiz] = useState(false);
    const [examStage, setExamStage] = useState('briefing'); // 'briefing' | 'in_progress' | 'result'
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [markedForReview, setMarkedForReview] = useState({});
    const [examTimeLeft, setExamTimeLeft] = useState(null);
    const [examViolations, setExamViolations] = useState([]);
    const [showSubmitConfirmModal, setShowSubmitConfirmModal] = useState(false);
    const [showExitConfirmModal, setShowExitConfirmModal] = useState(false);
    const [isExamFullscreen, setIsExamFullscreen] = useState(false);

    // Helper: Determine if module lessons are 100% completed
    const getModuleLessonStatus = (mod) => {
        if (!mod) return { isCompleted: false, completedCount: 0, totalCount: 0, percent: 0, nextLesson: null };
        const lessons = mod.lessons || [];
        const completedCount = lessons.filter(l => l.isCompleted).length;
        const totalCount = lessons.length;
        const isCompleted = totalCount > 0 && completedCount === totalCount;
        const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
        const nextLesson = lessons.find(l => !l.isCompleted) || lessons[0];
        return { isCompleted, completedCount, totalCount, percent, nextLesson };
    };

    // Visualizer availability: only modules with dedicated visualizers (Module 2, 3, 4 & 5)
    const currentLessonDoc = activeLesson?.lesson;
    const currentLessonId = currentLessonDoc?._id?.toString() || activeLesson?.lesson?._id?.toString();

    // Accurately locate the module that actually owns this lesson in curriculum
    const lessonOwningModule = (curriculum?.modules || []).find(m =>
        (m.lessons || []).some(l => l._id?.toString() === currentLessonId)
    );
    const currentModule = lessonOwningModule || activeModule;

    const courseCategory = (curriculum?.category || '').toUpperCase();
    const courseCode = (curriculum?.code || '').toUpperCase();
    const courseTitle = (curriculum?.title || '').toLowerCase();

    const isPythonCourse = Boolean(courseCode.includes('PY') || courseTitle.includes('python') || courseCategory === 'PYTHON');
    const isDsaCourse = Boolean(courseCategory === 'DSA' || courseCode.includes('DSA') || courseTitle.includes('data structure') || courseTitle.includes('algorithm'));
    const isMlCourse = Boolean(courseCategory === 'ML' || courseCode.includes('ML') || courseTitle.includes('machine learning'));
    const isDlCourse = Boolean(courseCategory === 'DL' || courseCode.includes('DL') || courseTitle.includes('deep learning') || courseTitle.includes('neural') || courseTitle.includes('pytorch'));
    const isGenAiCourse = Boolean(courseCategory === 'GEN AI' || courseCategory.includes('GEN') || courseCode.includes('GEN') || courseTitle.includes('generative ai') || courseTitle.includes('llm'));
    const isAgenticCourse = Boolean(courseCategory === 'AGENTIC AI' || courseCategory.includes('AGENTIC') || courseCode.includes('AGNT') || courseTitle.includes('agentic'));
    const isCCourse = Boolean(
        courseCategory === 'C' ||
        (courseCode.startsWith('C-') && !courseCode.startsWith('CPP-')) ||
        courseTitle.includes('c systems') ||
        courseTitle.includes("programming in 'c'") ||
        courseTitle.includes('programming in c') ||
        courseCode === 'C-SYS-101'
    );
    const isCppCourse = Boolean(courseCategory === 'C++' || courseCode.includes('CPP') || courseTitle.includes('c++'));
    const isJavaCourse = Boolean(courseCategory === 'JAVA' || courseCode.includes('JAVA') || courseTitle.includes('java'));

    const courseDefaultLang = isCCourse ? 'c' : isCppCourse ? 'cpp' : isJavaCourse ? 'java' : isDsaCourse ? 'cpp' : 'python';
    const courseLangLabel = isCCourse ? 'C' : isCppCourse ? 'C++' : isJavaCourse ? 'Java' : isDsaCourse ? 'C++' : 'Python';

    useEffect(() => {
        setPlaygroundLang(courseDefaultLang);
    }, [courseDefaultLang]);
    const courseDomainName = isPythonCourse ? 'PYTHON'
        : isDsaCourse ? 'DSA'
            : isMlCourse ? 'MACHINE LEARNING'
                : isDlCourse ? 'DEEP LEARNING'
                    : isGenAiCourse ? 'GENERATIVE AI'
                        : isAgenticCourse ? 'AGENTIC AI'
                            : isCCourse ? 'C SYSTEMS'
                                : isCppCourse ? 'MODERN C++'
                                    : isJavaCourse ? 'JAVA ENTERPRISE'
                                        : (courseCategory || 'TECHNICAL TRACK');

    // Strictly extract the integer module number (1, 2, 3, 4, 5, etc.) to prevent false substring matches
    let moduleNumber = typeof currentModule?.orderIndex === 'number' ? currentModule.orderIndex : null;
    if (moduleNumber === null && currentModule?.title) {
        const titleMatch = currentModule.title.match(/^\s*Module\s*(\d+)\b/i);
        if (titleMatch) moduleNumber = parseInt(titleMatch[1], 10);
    }
    if (moduleNumber === null && currentModule?._id && curriculum?.modules) {
        const foundModIdx = curriculum.modules.findIndex(m => m._id?.toString() === currentModule._id?.toString());
        if (foundModIdx !== -1) moduleNumber = foundModIdx + 1;
    }

    // Dedicated interactive visualizers for Modules 1 to 12
    const isModule1 = moduleNumber === 1;
    const isModule2 = moduleNumber === 2;
    const isModule3 = moduleNumber === 3;
    const isModule4 = moduleNumber === 4;
    const isModule5 = moduleNumber === 5;
    const isModule6 = moduleNumber === 6;
    const isModule7 = moduleNumber === 7;
    const isModule8 = moduleNumber === 8;
    const isModule9 = moduleNumber === 9;
    const isModule10 = moduleNumber === 10;
    const isModule11 = moduleNumber === 11;
    const isModule12 = moduleNumber === 12;
    const isModule13 = moduleNumber === 13;
    const isModule14 = moduleNumber === 14;
    const isModule15 = moduleNumber === 15;
    const isModule16 = moduleNumber === 16;
    const isModule17 = moduleNumber === 17;

    // Robust lesson order detection: use orderIndex, or fallback to index in currentModule.lessons
    const lessonIdxInModule = (currentModule?.lessons || []).findIndex(
        l => l._id?.toString() === currentLessonId
    );
    const lessonOrder = currentLessonDoc?.orderIndex ?? (lessonIdxInModule !== -1 ? lessonIdxInModule + 1 : undefined);

    // Determine which visualizer to show
    const getVisualizerType = () => {
        if (!isPythonCourse) {
            // Course-wise specialized visualizer workbench for other courses
            if (isDsaCourse) {
                if (
                    isModule1 &&
                    ((currentLessonDoc?.title && /introduction\s+to\s+programming/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('introduction-to-programming') ||
                        currentLessonDoc?.slug?.includes('intro-to-programming') ||
                        (lessonOrder === 1 && !/data\s+structures|algorithms/i.test(currentLessonDoc?.title || '')))
                ) {
                    return 'dsa-intro-programming';
                }
                if (
                    isModule1 &&
                    ((currentLessonDoc?.title && /variables|data\s*types|operators/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('variables-data-types') ||
                        (lessonOrder === 2 && !/classification|data\s*structures/i.test(currentLessonDoc?.title || '')))
                ) {
                    return 'dsa-variables-types-operators';
                }
                if (
                    isModule1 &&
                    ((currentLessonDoc?.title && /control\s*flow/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('control-flow') ||
                        (lessonOrder === 3 && !/abstract\s*data|adt/i.test(currentLessonDoc?.title || '')))
                ) {
                    return 'dsa-control-flow';
                }
                if (
                    isModule1 &&
                    ((currentLessonDoc?.title && /functions?|modular/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('functions') ||
                        (lessonOrder === 4 && !/pseudocode|flowchart/i.test(currentLessonDoc?.title || '')))
                ) {
                    return 'dsa-functions-modular';
                }
                if (
                    isModule1 &&
                    ((currentLessonDoc?.title && /memory\s*management|pointers?/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('memory-management') ||
                        (lessonOrder === 5 && !/time\s*complexity|space\s*complexity/i.test(currentLessonDoc?.title || '')))
                ) {
                    return 'dsa-memory-pointers';
                }
                if (
                    isModule1 &&
                    ((currentLessonDoc?.title && /problem[-\s]*solving/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('problem-solving') ||
                        (lessonOrder === 6 && !/best|average|worst/i.test(currentLessonDoc?.title || '')))
                ) {
                    return 'dsa-problem-solving';
                }
                if (
                    isModule3 &&
                    ((currentLessonDoc?.title && /array-based\s*problem|kadane|rotation|dynamic\s*arrays?/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('array-based-problem') ||
                        lessonOrder === 12)
                ) {
                    return 'dsa-array-problem-solving';
                }
                if (
                    isModule3 &&
                    ((currentLessonDoc?.title && /string\s*processing|subsequences|longest\s*unique\s*substring/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('string-processing') ||
                        currentLessonDoc?.slug?.includes('longest-unique-substring') ||
                        lessonOrder === 13)
                ) {
                    return 'dsa-string-subseq-unique';
                }
                if (
                    isModule4 &&
                    ((currentLessonDoc?.title && /advanced\s*linked\s*list|circular\s*doubly/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('advanced-linked-list') ||
                        lessonOrder === 11)
                ) {
                    return 'dsa-linked-list-advanced';
                }
                if (
                    isModule5 &&
                    ((currentLessonDoc?.title && /stack.*using\s*queues?|stack\s+implementation\s+using\s+queues/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('stack-using-queues') ||
                        currentLessonDoc?.slug?.includes('stack-implementation-using-queues') ||
                        lessonOrder === 14)
                ) {
                    return 'dsa-stack-using-queues';
                }
                if (
                    isModule5 &&
                    ((currentLessonDoc?.title && /monotonic\s*stack|stock\s*span|largest\s*rectangle|histogram/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('monotonic-stack') ||
                        lessonOrder === 15)
                ) {
                    return 'dsa-monotonic-stack';
                }
                if (
                    isModule5 &&
                    ((currentLessonDoc?.title && /sliding\s*window\s*maximum|advanced\s*queue\s*applications/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('sliding-window-maximum') ||
                        lessonOrder === 16)
                ) {
                    return 'dsa-sliding-window-queue';
                }
                if (
                    isModule6 &&
                    ((currentLessonDoc?.title && /advanced\s*backtracking|palindrome\s*partitioning|word\s*search/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('advanced-backtracking') ||
                        lessonOrder === 13)
                ) {
                    return 'dsa-advanced-backtracking';
                }
                if (
                    isModule7 &&
                    ((currentLessonDoc?.title && /lower\s*bound|upper\s*bound|insert\s*position|2d\s*matrix\s*search/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('lower-bound') ||
                        currentLessonDoc?.slug?.includes('2d-matrix-search') ||
                        lessonOrder === 8)
                ) {
                    return 'dsa-bounds-insert-matrix-search';
                }
                if (
                    isModule7 &&
                    ((currentLessonDoc?.title && /peak\s*element|nearly\s*sorted|allocate\s*books|aggressive\s*cows/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('peak-element') ||
                        currentLessonDoc?.slug?.includes('allocate-books') ||
                        lessonOrder === 9)
                ) {
                    return 'dsa-binary-search-apps';
                }
                if (
                    isModule7 &&
                    ((currentLessonDoc?.title && /median\s+of\s+two\s+sorted\s+arrays/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('median-of-two-sorted-arrays') ||
                        lessonOrder === 10)
                ) {
                    return 'dsa-median-sorted-arrays';
                }
                if (
                    isModule9 &&
                    ((currentLessonDoc?.title && /bloom\s*filter|probabilistic\s*hashing/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('bloom-filter') ||
                        lessonOrder === 12)
                ) {
                    return 'dsa-bloom-filter';
                }
                if (
                    isModule8 &&
                    ((currentLessonDoc?.title && /timsort|custom\s*object\s*sorting|lower\s*bounds?/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('timsort') ||
                        lessonOrder === 13)
                ) {
                    return 'dsa-timsort-bounds';
                }
                if (
                    isModule10 &&
                    ((currentLessonDoc?.title && /bst\s*validation|predecessor|successor/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('bst-validation') ||
                        lessonOrder === 16)
                ) {
                    return 'dsa-bst-validation-pred-succ';
                }
                if (
                    isModule10 &&
                    ((currentLessonDoc?.title && /constructing\s*trees|tree\s*views|boundary\s*traversal/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('tree-views') ||
                        currentLessonDoc?.slug?.includes('constructing-trees') ||
                        lessonOrder === 17)
                ) {
                    return 'dsa-tree-views-boundary';
                }
                if (
                    isModule10 &&
                    ((currentLessonDoc?.title && /root-to-leaf|maximum\s*path\s*sum/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('root-to-leaf') ||
                        currentLessonDoc?.slug?.includes('maximum-path-sum') ||
                        lessonOrder === 18)
                ) {
                    return 'dsa-root-to-leaf-max-path';
                }
                if (
                    isModule11 &&
                    ((currentLessonDoc?.title && /introduction\s+to\s+heaps|array\s*representation/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('introduction-to-heaps') ||
                        lessonOrder === 1)
                ) {
                    return 'dsa-heap-intro-array';
                }
                if (
                    isModule11 &&
                    ((currentLessonDoc?.title && /heap\s*operations|heapify|build\s*heap/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('heap-operations') ||
                        lessonOrder === 2)
                ) {
                    return 'dsa-heap-operations';
                }
                if (
                    isModule11 &&
                    ((currentLessonDoc?.title && /priority\s*queue/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('priority-queue') ||
                        lessonOrder === 3)
                ) {
                    return 'dsa-priority-queue';
                }
                if (
                    isModule11 &&
                    ((currentLessonDoc?.title && /heap-based\s*problem|top\s*k|merge\s*k|two\s*heaps\s*median/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('heap-based-problem') ||
                        lessonOrder === 4)
                ) {
                    return 'dsa-heap-problem-solving';
                }
                if (
                    isModule11 &&
                    ((currentLessonDoc?.title && /binomial|fibonacci|advanced\s*heap/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('binomial') ||
                        currentLessonDoc?.slug?.includes('fibonacci') ||
                        lessonOrder === 5)
                ) {
                    return 'dsa-binomial-fibonacci-heap';
                }
                if (
                    isModule12 &&
                    ((currentLessonDoc?.title && /introduction\s*to\s*graphs|graph\s*terminology/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('introduction-to-graphs') ||
                        lessonOrder === 1)
                ) {
                    return 'dsa-graph-intro-terminology';
                }
                if (
                    isModule12 &&
                    ((currentLessonDoc?.title && /graph\s*representation|adjacency\s*matrix|adjacency\s*list|edge\s*list/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('graph-representation') ||
                        lessonOrder === 2)
                ) {
                    return 'dsa-graph-representation';
                }
                if (
                    isModule12 &&
                    ((currentLessonDoc?.title && /directed\s*graph|topological|dag|scc/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('directed-graph') ||
                        currentLessonDoc?.slug?.includes('topological') ||
                        lessonOrder === 4)
                ) {
                    return 'dsa-directed-graph-topo-scc';
                }
                if (
                    isModule12 &&
                    ((currentLessonDoc?.title && /shortest\s*path|dijkstra|bellman|floyd/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('shortest-path') ||
                        lessonOrder === 5)
                ) {
                    return 'dsa-shortest-path';
                }
                if (
                    isModule12 &&
                    ((currentLessonDoc?.title && /minimum\s*spanning|mst|kruskal|prim|disjoint\s*set|dsu|bridge/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('minimum-spanning') ||
                        currentLessonDoc?.slug?.includes('disjoint-set') ||
                        lessonOrder === 6)
                ) {
                    return 'dsa-mst-dsu-bridges';
                }
                if (
                    isModule13 &&
                    ((currentLessonDoc?.title && /introduction\s*to\s*greedy/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('introduction-to-greedy') ||
                        lessonOrder === 1)
                ) {
                    return 'dsa-greedy-intro';
                }
                if (
                    isModule13 &&
                    ((currentLessonDoc?.title && /classic\s*greedy|activity\s*selection|fractional\s*knapsack|huffman/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('classic-greedy') ||
                        currentLessonDoc?.slug?.includes('activity-selection') ||
                        lessonOrder === 2)
                ) {
                    return 'dsa-classic-greedy';
                }
                if (
                    isModule13 &&
                    ((currentLessonDoc?.title && /greedy\s*application|gas\s*station|jump\s*game|greedy\s*vs\s*dp/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('greedy-applications') ||
                        currentLessonDoc?.slug?.includes('gas-station') ||
                        lessonOrder === 3)
                ) {
                    return 'dsa-greedy-applications';
                }
                if (
                    isModule14 &&
                    ((currentLessonDoc?.title && /introduction\s*to\s*dynamic\s*programming|memoization\s*&\s*tabulation/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('introduction-to-dynamic-programming') ||
                        lessonOrder === 1)
                ) {
                    return 'dsa-dp-intro-memo-tab';
                }
                if (
                    isModule14 &&
                    ((currentLessonDoc?.title && /one-dimensional\s*dynamic\s*programming|1d\s*dp/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('one-dimensional-dynamic-programming') ||
                        lessonOrder === 2)
                ) {
                    return 'dsa-one-dim-dp';
                }
                if (
                    isModule14 &&
                    ((currentLessonDoc?.title && /two-dimensional|grid\s*dynamic\s*programming|2d\s*dp/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('two-dimensional') ||
                        currentLessonDoc?.slug?.includes('grid-dynamic-programming') ||
                        lessonOrder === 3)
                ) {
                    return 'dsa-two-dim-grid-dp';
                }
                if (
                    isModule14 &&
                    ((currentLessonDoc?.title && /knapsack|subset-based|subset\s*sum/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('knapsack') ||
                        currentLessonDoc?.slug?.includes('subset') ||
                        lessonOrder === 4)
                ) {
                    return 'dsa-knapsack-subset-dp';
                }
                if (
                    isModule14 &&
                    (currentLessonDoc?.slug?.includes('word-break') ||
                        currentLessonDoc?.slug?.includes('distinct-subsequences'))
                ) {
                    return 'dsa-sequence-string-dp-2';
                }
                if (
                    isModule14 &&
                    ((currentLessonDoc?.title && /advanced\s*dynamic\s*programming|mcm|bitmask/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('advanced-dynamic-programming') ||
                        lessonOrder === 6)
                ) {
                    return 'dsa-advanced-dp';
                }
                if (
                    isModule15 &&
                    ((currentLessonDoc?.title && /balanced\s*search\s*trees|avl|red-black|b-trees/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('balanced-search-trees') ||
                        lessonOrder === 1)
                ) {
                    return 'dsa-balanced-trees';
                }
                if (
                    isModule15 &&
                    ((currentLessonDoc?.title && /trie|prefix\s*trees/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('trie') ||
                        lessonOrder === 2)
                ) {
                    return 'dsa-trie-prefix-tree';
                }
                if (
                    isModule15 &&
                    ((currentLessonDoc?.title && /segment\s*trees|lazy\s*propagation|range\s*query/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('segment-tree') ||
                        lessonOrder === 3)
                ) {
                    return 'dsa-segment-tree-lazy';
                }
                if (
                    isModule15 &&
                    ((currentLessonDoc?.title && /fenwick|sparse\s*table|binary\s*indexed/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('fenwick') ||
                        currentLessonDoc?.slug?.includes('sparse-table') ||
                        lessonOrder === 4)
                ) {
                    return 'dsa-fenwick-sparse-table';
                }
                if (
                    isModule15 &&
                    ((currentLessonDoc?.title && /skip\s*list|suffix\s*array|suffix\s*tree/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('skip-list') ||
                        currentLessonDoc?.slug?.includes('suffix') ||
                        lessonOrder === 5)
                ) {
                    return 'dsa-skip-list-suffix';
                }
                if (
                    isModule16 &&
                    ((currentLessonDoc?.title && /reservoir\s*sampling|coordinate\s*compression|sweep\s*line|mo'?s\s*algorithm/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('reservoir-sampling') ||
                        currentLessonDoc?.slug?.includes('sweep-line') ||
                        lessonOrder === 11)
                ) {
                    return 'dsa-advanced-techniques';
                }
                if (
                    isModule17 &&
                    ((currentLessonDoc?.title && /number\s*theory|primes|gcd\/lcm|extended\s*euclidean|sieve/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('number-theory') ||
                        currentLessonDoc?.slug?.includes('sieve') ||
                        lessonOrder === 1)
                ) {
                    return 'dsa-number-theory';
                }
                if (
                    isModule17 &&
                    ((currentLessonDoc?.title && /modular\s*arithmetic|fast\s*exponentiation|combinatorics/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('modular-arithmetic') ||
                        currentLessonDoc?.slug?.includes('combinatorics') ||
                        lessonOrder === 2)
                ) {
                    return 'dsa-modular-combinatorics';
                }
                if (
                    isModule17 &&
                    ((currentLessonDoc?.title && /mathematical\s*foundations|induction|loop\s*invariants|correctness/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('induction') ||
                        currentLessonDoc?.slug?.includes('loop-invariants') ||
                        lessonOrder === 3)
                ) {
                    return 'dsa-induction-invariants';
                }
                if (
                    isModule17 &&
                    ((currentLessonDoc?.title && /computational\s*complexity|np-complete|approximation|\bp,\s*np/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('computational-complexity') ||
                        currentLessonDoc?.slug?.includes('np-complete') ||
                        lessonOrder === 4)
                ) {
                    return 'dsa-complexity-classes';
                }
                if (
                    isModule17 &&
                    ((currentLessonDoc?.title && /advanced\s*graph\s*optimization|network\s*flow|max-flow|min-cut/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('network-flow') ||
                        currentLessonDoc?.slug?.includes('max-flow') ||
                        lessonOrder === 5)
                ) {
                    return 'dsa-network-flow';
                }
                if (
                    isModule14 &&
                    ((currentLessonDoc?.title && /sequence\s*and\s*string|edit\s*distance|longest\s*increasing/i.test(currentLessonDoc.title)) ||
                        currentLessonDoc?.slug?.includes('sequence-and-string') ||
                        lessonOrder === 5)
                ) {
                    return 'dsa-sequence-string-dp';
                }
                return resolveDsaVisualizerTarget(moduleNumber, lessonOrder, currentLessonDoc?.title, currentModule?.title, '', currentLessonDoc?._id)
                    ? 'course-dsa'
                    : null;
            }
            if (isMlCourse) return 'course-ml';
            if (isDlCourse) return 'course-dl';
            if (isGenAiCourse) return 'course-genai';
            if (isAgenticCourse) return 'course-agentic';
            if (isCCourse) {
                // Modules 2 to 11 dedicated C visualizers
                if (isModule2) return 'c-tokens';
                if (isModule3) return 'c-control';
                if (isModule4) return 'c-loops';
                if (isModule5) return 'c-arrays-strings';
                if (isModule6) return 'c-functions';
                if (isModule7) return 'c-pointers';
                if (isModule8) return 'c-struct-union';
                if (isModule9) return 'c-file-handling';
                if (isModule10) return 'c-dynamic-memory';
                if (isModule11) return 'c-storage-preprocessor';
                return 'c-tokens';
            }
            if (isCppCourse) {
                if (isModule1 && (lessonOrder === 1 || /introduction of\s*['"]?c\+\+/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-intro';
                }
                if (isModule1 && (lessonOrder === 2 || /structure of\s*['"]?c\+\+/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-program-structure';
                }
                if (isModule1 && (lessonOrder === 3 || /executing\s*(and|&)\s*debugging|debugging/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-execution-debug';
                }
                if (isModule1 && (lessonOrder === 4 || /oop\s*architecture|oop\s*foundations|object[- ]oriented/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-oop-foundations';
                }
                if (isModule1 && (lessonOrder === 5 || /features\s*of\s*oop/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-oop-features';
                }
                if (isModule2 && (lessonOrder === 7 || /scope|lifetime/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-scope-lifetime';
                }
                if (isModule2 && (lessonOrder === 8 || /struct|union|enum/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-struct-union-enum';
                }
                if (isModule2 && (lessonOrder === 1 || /keyword|identifier/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-keywords-identifiers';
                }
                if (isModule2 && (lessonOrder === 2 || /\bvariables?\b/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-variables';
                }
                if (isModule2 && (lessonOrder === 3 || /data\s*types?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-data-types';
                }
                if (isModule2 && (lessonOrder === 4 || /constants?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-constants';
                }
                if (isModule2 && (lessonOrder === 6 || /precedence/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-operator-precedence';
                }
                if (isModule2 && (lessonOrder === 5 || /operators?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-operators';
                }
                if (isModule3 && (lessonOrder === 1 || /conditional|\bif\b|\bswitch\b/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-conditionals';
                }
                if (isModule3 && (lessonOrder === 2 || /\bfor\b.*loop|for\s+loop/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-for-loop';
                }
                if (isModule3 && (lessonOrder === 3 || /while/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-while-dowhile';
                }
                if (isModule3 && (lessonOrder === 4 || /increment|decrement/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-increment-decrement';
                }
                if (isModule3 && (lessonOrder === 5 || /input\/output|\bcin\b|\bcout\b|casting|ternary/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-io-cast-ternary';
                }
                if (isModule3 && (lessonOrder === 6 || /pattern|mathematical\s*loops?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-patterns-math-loops';
                }
                if (isModule4 && (lessonOrder === 1 || /\barrays?\b/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-arrays';
                }
                if (isModule4 && (lessonOrder === 2 || /strings?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-strings';
                }
                if (isModule4 && (lessonOrder === 4 || /smart\s*pointer|unique_ptr|shared_ptr|weak_ptr/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-smart-pointers';
                }
                if (isModule4 && (lessonOrder === 3 || /pointer/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-pointers';
                }
                if (isModule5 && (lessonOrder === 1 || /call\s*by\s*reference|return\s*by\s*reference/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-call-return-by-ref';
                }
                if (isModule5 && (lessonOrder === 2 || /overloading|default\s*arguments?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-overloading-default-args';
                }
                if (isModule5 && (lessonOrder === 3 || /\binline\b/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-inline-function';
                }
                if (isModule5 && (lessonOrder === 4 || /recursion|lambda/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-recursion-lambda';
                }
                if (isModule6 && (lessonOrder === 9 || /manipulator/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-manipulators';
                }
                if (isModule6 && (lessonOrder === 8 || /formatted\s+and\s+unformatted/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-formatted-unformatted-io';
                }
                if (isModule6 && (lessonOrder === 7 || /stream\s*classes?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-stream-classes';
                }
                if (isModule6 && (lessonOrder === 6 || /managing\s*console|console\s*i\/o/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-managing-console-io';
                }
                if (isModule6 && (lessonOrder === 5 || /friend/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-friend-functions';
                }
                if (isModule6 && (lessonOrder === 4 || /static\s*(class)?\s*members?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-static-members';
                }
                if (isModule6 && (lessonOrder === 3 || /array\s+of\s+objects?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-array-of-objects';
                }
                if (isModule6 && (lessonOrder === 2 || /data\s*members?|member\s*functions?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-data-members-functions';
                }
                if (isModule6 && (lessonOrder === 1 || /classes?|access\s*specifier|object\s*specifier/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-classes-access-specifiers';
                }
                if (isModule7 && (lessonOrder === 4 || /usage\s+of\s+destructor|destructor/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-destructor-usage';
                }
                if (isModule7 && (lessonOrder === 3 || /memory\s*allocation|new\s+and\s+delete/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-new-delete-memory';
                }
                if (isModule7 && (lessonOrder === 2 || /types\s+of\s+constructors?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-constructor-types';
                }
                if (isModule7 && (lessonOrder === 1 || /concept\s+of\s+constructor/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-constructor-concept';
                }
                if (isModule8 && (lessonOrder === 2 || /overloading\s+using\s+friend|friend\s+operator/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-friend-operator-overloading';
                }
                if (isModule8 && (lessonOrder === 1 || /overloading\s+unary|operator\s+overloading/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-operator-overloading-lab';
                }
                if (isModule9 && (lessonOrder === 4 || /virtual\s+functions?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-virtual-functions';
                }
                if (isModule9 && (lessonOrder === 3 || /constructor\s+and\s+destructor\s+in\s+derived/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-derived-ctor-dtor';
                }
                if (isModule9 && (lessonOrder === 2 || /virtual\s+base|abstract\s+base/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-virtual-abstract-base';
                }
                if (isModule9 && (lessonOrder === 1 || /types\s+of\s+inheritance/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-inheritance-types';
                }
                if (isModule12 && (lessonOrder === 5 || /modern\s+c\+\+|c\+\+17|c\+\+20/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-modern-features';
                }
                if (isModule12 && (lessonOrder === 4 || /iterators?\s*(&|and)?\s*algorithms?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-iterators-algorithms';
                }
                if (isModule12 && (lessonOrder === 3 || /associative|hash.*adapter|container\s+adapters?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-associative-hash-adapters';
                }
                if (isModule12 && (lessonOrder === 2 || /sequence\s+containers?|vector,\s*deque/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-sequence-containers';
                }
                if (isModule12 && (lessonOrder === 1 || /templates?\s*(&|and)?\s*generic\s+programming/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-templates-generic';
                }
                if (isModule11 && (lessonOrder === 3 || /use\s+of\s+throw|throw\s+keyword/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-throw-keyword';
                }
                if (isModule11 && (lessonOrder === 2 || /try\s+and\s+catch|implementing\s+try/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-try-catch';
                }
                if (isModule11 && (lessonOrder === 1 || /various\s+exception|exception\s+handling\s+classes|stdexcept/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-exception-classes';
                }
                if (isModule10 && (lessonOrder === 3 || /random\s+access|file\s+updation|updation/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-random-access-update';
                }
                if (isModule10 && (lessonOrder === 2 || /file\s+pointer|seekg|seekp|tellg|tellp/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-file-pointer';
                }
                if (isModule10 && (lessonOrder === 1 || /file\s+operations?/i.test(currentLessonDoc?.title || ''))) {
                    return 'cpp-file-operations';
                }
                const mTitle = (currentModule?.title || '').toLowerCase();
                if (mTitle.includes('token') || mTitle.includes('data type') || mTitle.includes('variable')) return 'cpp-tokens';
                if (mTitle.includes('control flow') || mTitle.includes('loop') || mTitle.includes('pattern')) return 'cpp-control-basics';
                if (mTitle.includes('array') || mTitle.includes('pointer')) return 'cpp-arrays-pointers';
                if (mTitle.includes('stl') || mTitle.includes('template')) return 'cpp-templates-stl';
                if (mTitle.includes('function') || mTitle.includes('recursion')) return 'cpp-functions';
                if (mTitle.includes('class') && mTitle.includes('object')) return 'cpp-classes-objects';
                if (mTitle.includes('constructor') || mTitle.includes('destructor')) return 'cpp-constructors';
                if (mTitle.includes('operator')) return 'cpp-operator-overload';
                if (mTitle.includes('inheritance')) return 'cpp-inheritance';
                if (mTitle.includes('file')) return 'cpp-files';
                if (mTitle.includes('exception')) return 'cpp-exceptions';
                if (isModule1) return 'cpp-intro-oop';
                return 'cpp-intro-oop';
            }
            if (isJavaCourse) return 'course-java';
            return null;
        }

        // All 12 Python Masterclass modules (100% preserved)
        if (isModule1) {
            if (lessonOrder === 6 || (currentLessonDoc?.title && /comments?/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('comments')) {
                return 'python-comments';
            }
            if (lessonOrder === 5 || (currentLessonDoc?.title && /syntax|indentation/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('syntax')) {
                return 'python-syntax-indentation';
            }
            if (lessonOrder === 4 || (currentLessonDoc?.title && /setup|first\s+python\s+program|hello\s+world/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('setup')) {
                return 'python-setup-first';
            }
            if (lessonOrder === 3 || (currentLessonDoc?.title && /python\s*2\s*vs\s*python\s*3|py2\s*vs\s*py3/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('python-2-vs-python-3')) {
                return 'python-2-vs-3';
            }
            if (lessonOrder === 2 || (currentLessonDoc?.title && /unique\s+features/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('unique-features')) {
                return 'python-unique-features';
            }
            if (lessonOrder === 1 || (currentLessonDoc?.title && /what\s+is\s+python|history/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('what-is-python')) {
                return 'python-intro-history';
            }
        }
        if (isModule2) {
            if ((currentLessonDoc?.title && /operators?|expressions?|statements?/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('operators')) return 'python-operators-expressions';
            if ((currentLessonDoc?.title && /booleans?|comparison/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('booleans')) return 'python-booleans-comparison';
            if ((currentLessonDoc?.title && /\bstrings?\b/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('strings')) return 'python-strings';
            if ((currentLessonDoc?.title && /data\s*types?|numbers?/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('data-types')) return 'python-datatypes-numbers';
            if ((currentLessonDoc?.title && /\bvariables?\b/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('variables')) return 'python-variables';
            if (lessonOrder === 4 || (currentLessonDoc?.title && /break|continue|pass|control/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('break')) return 'loop-control';
            if (lessonOrder === 3 || (currentLessonDoc?.title && /\bfor\b.*loop/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('for-loop')) return 'for';
            if (lessonOrder === 2 || (currentLessonDoc?.title && /while/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('while')) return 'while';
            if (lessonOrder === 1 || (currentLessonDoc?.title && /decision|if-else|if-elif/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('decision')) return 'decision';
            return 'decision';
        }
        if (isModule3) {
            // Module 3: Specialized Visualizer per Topic
            if ((currentLessonDoc?.title && /range|tuple/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('tuple') || currentLessonDoc?.slug?.includes('range')) return 'tuple';
            if ((currentLessonDoc?.title && /generator|yield|comprehension/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('generator') || currentLessonDoc?.slug?.includes('comprehension')) return 'generator';
            if ((currentLessonDoc?.title && /copy|iterator|enumerate/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('copy') || currentLessonDoc?.slug?.includes('iterator')) return 'copy-trap';
            if ((currentLessonDoc?.title && /list/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('list')) return 'list';
            return 'list';
        }
        if (isModule4) {
            // Module 4: Dictionaries and Sets (Specialized Visualizer per Topic)
            // Priority check to avoid false matches on 'dict' or 'set' substrings
            if (lessonOrder === 4 || (currentLessonDoc?.title && /theory|frozen/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('theory') || currentLessonDoc?.slug?.includes('frozen')) {
                return 'set-theory';
            }
            if (lessonOrder === 3 || (currentLessonDoc?.title && /sets in python|core oper/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('core-oper')) {
                return 'set-ops';
            }
            if (lessonOrder === 2 || (currentLessonDoc?.title && /method|compreh/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('method') || currentLessonDoc?.slug?.includes('compreh')) {
                return 'dict-methods';
            }
            if (lessonOrder === 1 || (currentLessonDoc?.title && /intro|hash/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('intro') || currentLessonDoc?.slug?.includes('hashmap')) {
                return 'dict-hashmap';
            }
            return 'dict-hashmap';
        }
        if (isModule5) {
            // Module 5: Input and Output in Python (Specialized Visualizer per Topic)
            if ((currentLessonDoc?.title && /binary|pickle/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('pickle') || currentLessonDoc?.slug?.includes('binary')) {
                return 'pickle-binary';
            }
            if ((currentLessonDoc?.title && /csv|json|structured/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('csv') || currentLessonDoc?.slug?.includes('json')) {
                return 'structured-data';
            }
            if ((currentLessonDoc?.title && /write|writing|append/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('write') || currentLessonDoc?.slug?.includes('append')) {
                return 'file-write';
            }
            if ((currentLessonDoc?.title && /read|context|reading/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('read') || currentLessonDoc?.slug?.includes('context')) {
                return 'file-read';
            }
            return 'file-read';
        }
        if (isModule6) {
            // Module 6: Functions, Modules and Packages (Specialized Visualizer per Topic)
            if ((currentLessonDoc?.title && /module|package|pip/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('package') || currentLessonDoc?.slug?.includes('module')) {
                return 'modules-packages';
            }
            if ((currentLessonDoc?.title && /recursion|closure|decorator/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('recursion') || currentLessonDoc?.slug?.includes('closure') || currentLessonDoc?.slug?.includes('decorator')) {
                return 'recursion-decorator';
            }
            if ((currentLessonDoc?.title && /scope|legb|lambda/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('scope') || currentLessonDoc?.slug?.includes('lambda')) {
                return 'scope-lambda';
            }
            if ((currentLessonDoc?.title && /args|kwargs|default/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('args') || currentLessonDoc?.slug?.includes('kwargs')) {
                return 'args-kwargs';
            }
            if ((currentLessonDoc?.title && /builtin|built-in|defining/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('built-in')) {
                return 'builtin-functions';
            }
            return 'builtin-functions';
        }
        if (isModule7) {
            // Module 7: Object-Oriented Python
            if ((currentLessonDoc?.title && /abstract|interface|abc/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('abstract')) {
                return 'abstract-class';
            }
            if ((currentLessonDoc?.title && /inheritance|super|overriding|polymorphism/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('inheritance') || currentLessonDoc?.slug?.includes('polymorphism')) {
                return 'inheritance-polymorphism';
            }
            if ((currentLessonDoc?.title && /method|access/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('method') || currentLessonDoc?.slug?.includes('access-control')) {
                return 'method-types-access';
            }
            if ((currentLessonDoc?.title && /namespace|class var|instance var/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('variables-and-namespaces')) {
                return 'class-vs-instance-vars';
            }
            if ((currentLessonDoc?.title && /self|constructor|__init__|__str__/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('self-constructors')) {
                return 'constructor-self';
            }
            if ((currentLessonDoc?.title && /overview|class/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('overview-of-oop')) {
                return 'oop-overview';
            }
            return 'oop-overview';
        }
        if (isModule8) {
            // Module 8: Exceptions (4 specialized topics)
            if (lessonOrder === 4 || (currentLessonDoc?.title && /raising|custom|user-defined/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('raising')) {
                return 'custom-exceptions';
            }
            if (lessonOrder === 3 || (currentLessonDoc?.title && /standard|builtin/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('standard-builtin')) {
                return 'standard-exceptions';
            }
            if (lessonOrder === 2 || (currentLessonDoc?.title && /try|except|finally|else/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('try-except')) {
                return 'try-except-else-finally';
            }
            if (lessonOrder === 1 || (currentLessonDoc?.title && /classification|error/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('error-classification')) {
                return 'error-classification';
            }
            return 'error-classification';
        }
        if (isModule9) {
            // Module 9: Python Regular Expressions (4 specialized topics)
            if (lessonOrder === 4 || (currentLessonDoc?.title && /extended|greedy|validation/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('extended-patterns')) {
                return 'greedy-lazy-validation';
            }
            if (lessonOrder === 3 || (currentLessonDoc?.title && /findall|finditer|sub|substitution/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('findall-finditer')) {
                return 'findall-sub';
            }
            if (lessonOrder === 2 || (currentLessonDoc?.title && /match.*search|fullmatch/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('match-search')) {
                return 'match-search-fullmatch';
            }
            if (lessonOrder === 1 || (currentLessonDoc?.title && /regex|symbol|introduction/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('introduction-to-regex')) {
                return 'regex-symbols';
            }
            return 'regex-symbols';
        }
        if (isModule10) {
            // Module 10: Python Multithreaded Programming (5 specialized topics)
            if (lessonOrder === 5 || (currentLessonDoc?.title && /deadlock|daemon/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('deadlocks')) {
                return 'deadlocks-daemon';
            }
            if (lessonOrder === 4 || (currentLessonDoc?.title && /semaphore|queue|producer/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('semaphores-queues')) {
                return 'semaphores-queues';
            }
            if (lessonOrder === 3 || (currentLessonDoc?.title && /synchronization|race|lock/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('thread-synchronization')) {
                return 'thread-synchronization';
            }
            if (lessonOrder === 2 || (currentLessonDoc?.title && /starting|threading module/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('starting-threads')) {
                return 'threading-module';
            }
            if (lessonOrder === 1 || (currentLessonDoc?.title && /processes|gil/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('processes-vs-threads')) {
                return 'processes-threads-gil';
            }
            return 'processes-threads-gil';
        }
        if (isModule11) {
            // Module 11: Using Databases in Python (6 specialized topics)
            if (lessonOrder === 6 || (currentLessonDoc?.title && /sqlite|ddl vs dml/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('ddl-vs-dml')) {
                return 'ddl-dml-sqlite';
            }
            if (lessonOrder === 5 || (currentLessonDoc?.title && /read|select|fetchall/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('read-queries')) {
                return 'read-queries';
            }
            if (lessonOrder === 4 || (currentLessonDoc?.title && /dml|insert|injection/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('dml-insert')) {
                return 'dml-insert-injection';
            }
            if (lessonOrder === 3 || (currentLessonDoc?.title && /ddl|create.*database|create.*table/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('ddl-create')) {
                return 'ddl-operations';
            }
            if (lessonOrder === 2 || (currentLessonDoc?.title && /connection|connecting/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('creating-database-connections')) {
                return 'database-connection';
            }
            if (lessonOrder === 1 || (currentLessonDoc?.title && /basics|driver/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('database-basics')) {
                return 'database-drivers';
            }
            return 'database-drivers';
        }
        if (isModule12) {
            // Module 12: Data Science Using Python (8 specialized topics)
            if (lessonOrder === 8 || (currentLessonDoc?.title && /project|student.*result/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('student-results')) {
                return 'student-results-project';
            }
            if (lessonOrder === 7 || (currentLessonDoc?.title && /matplotlib|visual analytics/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('matplotlib-visual-analytics')) {
                return 'matplotlib-visual-analytics';
            }
            if (lessonOrder === 6 || (currentLessonDoc?.title && /statistics|groupby|missing/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('pandas-statistics')) {
                return 'pandas-stats-groupby-missing';
            }
            if (lessonOrder === 5 || (currentLessonDoc?.title && /loc vs iloc|alignment/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('pandas-loc-iloc')) {
                return 'pandas-loc-iloc-alignment';
            }
            if (lessonOrder === 4 || (currentLessonDoc?.title && /series.*dataframe|part b.*pandas/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('pandas-series')) {
                return 'pandas-series-dataframes';
            }
            if (lessonOrder === 3 || (currentLessonDoc?.title && /processing|file i\/o|file io/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('numpy-array-processing')) {
                return 'numpy-processing-file-io';
            }
            if (lessonOrder === 2 || (currentLessonDoc?.title && /indexing|transposition|ufunc/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('numpy-indexing')) {
                return 'numpy-indexing-ufuncs';
            }
            if (lessonOrder === 1 || (currentLessonDoc?.title && /numpy|creating arrays/i.test(currentLessonDoc.title)) || currentLessonDoc?.slug?.includes('numpy-introduction')) {
                return 'numpy-intro-arrays';
            }
            return 'numpy-intro-arrays';
        }
        return null;
    };
    const visualizerType = getVisualizerType();
    const hasVisualizer = Boolean(visualizerType);

    useEffect(() => {
        if (activeTab === 'visualizer' && !hasVisualizer && !isDsaCourse) {
            setActiveTab('content');
        }
    }, [hasVisualizer, activeTab, isDsaCourse]);

    // Helper to mark a lesson completed, persist to localStorage, notify dashboard in real time & sync with backend
    const markLessonAsCompleted = async (targetModId, targetLessonId) => {
        if (!targetModId || !targetLessonId || !courseId) return;

        let calculatedOverall = 0;
        let lessonTitle = '';

        // Optimistically update curriculum state immediately for real-time reactivity
        setCurriculum(prev => {
            if (!prev || !prev.modules) return prev;
            let totalLessons = 0;
            let totalCompleted = 0;

            const updatedModules = prev.modules.map(mod => {
                const isTargetMod = mod._id?.toString() === targetModId?.toString();
                const lessons = (mod.lessons || []).map(l => {
                    const isTargetLes = l._id?.toString() === targetLessonId?.toString();
                    if (isTargetLes) lessonTitle = l.title;
                    const isCompleted = l.isCompleted || (isTargetMod && isTargetLes);
                    if (isCompleted) totalCompleted++;
                    totalLessons++;
                    return { ...l, isCompleted };
                });
                const modCompletedCount = lessons.filter(l => l.isCompleted).length;
                const modProgress = lessons.length > 0 ? Math.round((modCompletedCount / lessons.length) * 100) : 0;
                return {
                    ...mod,
                    lessons,
                    progressPercent: modProgress,
                    isCompleted: mod.isCompleted || (lessons.length > 0 && modCompletedCount === lessons.length)
                };
            });

            calculatedOverall = totalLessons > 0 ? Math.min(100, Math.round((totalCompleted / totalLessons) * 100)) : 100;

            return {
                ...prev,
                overallPercentage: calculatedOverall,
                modules: updatedModules
            };
        });

        // Save immediately into user-scoped localStorage
        try {
            const stored = getLocalStudentProgress(userStorageId);
            const cKey = courseId.toString();
            const courseProg = stored[cKey] || { completedLessons: [] };
            const lesStr = targetLessonId.toString();
            if (!courseProg.completedLessons) courseProg.completedLessons = [];
            if (!courseProg.completedLessons.includes(lesStr)) {
                courseProg.completedLessons.push(lesStr);
            }
            courseProg.overallPercentage = calculatedOverall;
            courseProg.lastUpdated = new Date().toISOString();
            stored[cKey] = courseProg;
            setLocalStudentProgress(userStorageId, stored);

            // Dispatch global event for real-time dashboard sync
            window.dispatchEvent(new CustomEvent('course-progress-updated', {
                detail: {
                    courseId: cKey,
                    overallPercentage: calculatedOverall,
                    moduleId: targetModId.toString(),
                    lessonId: lesStr
                }
            }));
        } catch (e) {
            console.error('LocalStorage progress save error:', e);
        }

        // Show subtle completion notification
        setCompletionToast({
            title: cleanLessonTitle(lessonTitle) || 'Topic Completed',
            show: true
        });
        setTimeout(() => {
            setCompletionToast(null);
        }, 3500);

        // Sync with backend API
        try {
            await api.post(`/courses/${courseId}/modules/${targetModId}/lessons/${targetLessonId}/complete`, {
                timeSpentSeconds: 60
            });
        } catch (err) {
            console.error('Backend sync error (saved locally):', err);
        }
    };

    // Scroll listener on main content area: auto-completes topic on scroll
    const handleScroll = (e) => {
        if (!activeModule?._id || !activeLesson?.lesson?._id) return;
        const lesId = activeLesson.lesson._id.toString();
        if (triggeredLessons.current.has(lesId)) return;

        // Check if lesson is already marked as completed
        const currentMod = curriculum?.modules?.find(m => m._id?.toString() === activeModule._id?.toString());
        const currentLes = currentMod?.lessons?.find(l => l._id?.toString() === lesId);
        if (currentLes?.isCompleted) return;

        const el = e.currentTarget;
        if (!el) return;

        const scrollHeight = el.scrollHeight;
        const scrollTop = el.scrollTop;
        const clientHeight = el.clientHeight;

        // Trigger when scrolled through 50% or within 220px of bottom
        const scrolledRatio = (scrollTop + clientHeight) / scrollHeight;
        const nearBottom = (scrollHeight - scrollTop - clientHeight) <= 220;

        if (scrolledRatio >= 0.5 || nearBottom) {
            triggeredLessons.current.add(lesId);
            markLessonAsCompleted(activeModule._id, activeLesson.lesson._id);
        }
    };

    // Scroll to top only when switching to a different lesson or module
    useEffect(() => {
        if (mainScrollRef.current) {
            mainScrollRef.current.scrollTop = 0;
        }
    }, [activeLesson?.lesson?._id, activeModule?._id]);

    // Auto-mark short topics after reading (without resetting scroll position)
    useEffect(() => {
        if (!activeModule?._id || !activeLesson?.lesson?._id) return;
        const lesId = activeLesson.lesson._id.toString();
        if (triggeredLessons.current.has(lesId)) return;

        const currentMod = curriculum?.modules?.find(m => m._id?.toString() === activeModule._id?.toString());
        const currentLes = currentMod?.lessons?.find(l => l._id?.toString() === lesId);
        if (currentLes?.isCompleted) return;

        // Auto-mark short topics (or visualizers that fit cleanly on screen) after 4 seconds of reading/interaction
        const timer = setTimeout(() => {
            if (mainScrollRef.current) {
                const { scrollHeight, clientHeight } = mainScrollRef.current;
                if (scrollHeight <= clientHeight + 160) {
                    triggeredLessons.current.add(lesId);
                    markLessonAsCompleted(activeModule._id, activeLesson.lesson._id);
                }
            }
        }, 4000);

        return () => clearTimeout(timer);
    }, [activeLesson?.lesson?._id, activeModule?._id, curriculum]);

    // Fetch Course Curriculum
    const fetchCurriculum = async (targetLessonId = null) => {
        try {
            setLoading(true);
            setAccessDenied(false);
            setLockedNotice(null);
            const res = await api.get(`/courses/${courseId}/curriculum`);
            if (res.data.success) {
                const data = res.data.data;

                // Seamlessly ensure full multi-module curriculum (and split single-topic lessons) even if API cache or old DB had fewer modules/lessons
                const defaultCurr = getCourseWiseDefaultCurriculum(courseId, data.code, data.title, data.category);
                if (defaultCurr && defaultCurr.modules) {
                    const dataLessonTotal = (data.modules || []).reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
                    const defaultLessonTotal = defaultCurr.modules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
                    if (defaultCurr.code === 'SHU-PY-101' || !data.modules || data.modules.length < defaultCurr.modules.length) {
                        const existingMods = data.modules || [];
                        data.modules = defaultCurr.modules.map((defMod) => {
                            const matchedDbMod = existingMods.find(m =>
                                (m._id && m._id.toString() === defMod._id?.toString()) ||
                                (m.title && defMod.title && m.title.trim().toLowerCase() === defMod.title.trim().toLowerCase())
                            );
                            if (!matchedDbMod) return defMod;
                            const dbLessons = matchedDbMod.lessons || [];
                            const mergedLessons = (defMod.lessons || []).map((defLes) => {
                                const matchedDbLes = dbLessons.find(l =>
                                    (l._id && l._id.toString() === defLes._id?.toString()) ||
                                    (l.title && defLes.title && l.title.trim().toLowerCase() === defLes.title.trim().toLowerCase())
                                );
                                return matchedDbLes
                                    ? { ...defLes, isCompleted: Boolean(matchedDbLes.isCompleted || defLes.isCompleted) }
                                    : defLes;
                            });
                            return {
                                ...defMod,
                                isCompleted: Boolean(matchedDbMod.isCompleted || defMod.isCompleted),
                                progressPercent: matchedDbMod.progressPercent ?? defMod.progressPercent,
                                lessons: mergedLessons
                            };
                        });
                        if (defaultCurr.title) data.title = defaultCurr.title;
                        if (defaultCurr.code) data.code = defaultCurr.code;
                    } else if (dataLessonTotal < defaultLessonTotal) {
                        data.modules = defaultCurr.modules.map((defMod, idx) => {
                            const dbMod = data.modules[idx];
                            if (!dbMod) return defMod;
                            return {
                                ...dbMod,
                                lessons: defMod.lessons
                            };
                        });
                    }
                }

                // Merge with user-scoped localStorage cached progress for offline & instant persistence
                try {
                    const stored = getLocalStudentProgress(userStorageId);
                    const localProg = stored[courseId?.toString()];
                    if (localProg?.completedLessons?.length > 0 && data.modules) {
                        const localSet = new Set(localProg.completedLessons.map(String));
                        let totalLessons = 0;
                        let totalCompleted = 0;
                        data.modules = data.modules.map(mod => {
                            const lessons = (mod.lessons || []).map(l => {
                                const isCompleted = l.isCompleted || localSet.has(l._id?.toString());
                                if (isCompleted) totalCompleted++;
                                totalLessons++;
                                return { ...l, isCompleted };
                            });
                            const modCompletedCount = lessons.filter(l => l.isCompleted).length;
                            const modProgress = lessons.length > 0 ? Math.round((modCompletedCount / lessons.length) * 100) : 0;
                            return {
                                ...mod,
                                lessons,
                                progressPercent: modProgress,
                                isCompleted: mod.isCompleted || (lessons.length > 0 && modCompletedCount === lessons.length)
                            };
                        });
                        const calculatedOverall = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
                        if (calculatedOverall > (data.overallPercentage || 0)) {
                            data.overallPercentage = calculatedOverall;
                        }
                        if (localProg.overallPercentage !== data.overallPercentage) {
                            stored[courseId.toString()] = {
                                ...localProg,
                                overallPercentage: data.overallPercentage
                            };
                            setLocalStudentProgress(userStorageId, stored);
                        }
                    } else if ((data.overallPercentage || 0) > 0 && courseId) {
                        stored[courseId.toString()] = {
                            ...(localProg || { completedLessons: [] }),
                            overallPercentage: data.overallPercentage
                        };
                        setLocalStudentProgress(userStorageId, stored);
                    }
                } catch (e) {
                    console.error('Error merging local progress:', e);
                }

                setCurriculum(data);

                // Determine active module and lesson
                let mod = data.modules?.[0];
                let les = mod?.lessons?.[0];

                if (targetLessonId) {
                    for (const m of data.modules) {
                        const foundL = m.lessons.find(l => l._id.toString() === targetLessonId);
                        if (foundL) {
                            mod = m;
                            les = foundL;
                            break;
                        }
                    }
                } else if (data.currentActiveLessonId) {
                    for (const m of data.modules) {
                        const foundL = m.lessons.find(l => l._id.toString() === data.currentActiveLessonId);
                        if (foundL) {
                            mod = m;
                            les = foundL;
                            break;
                        }
                    }
                }

                setActiveModule(mod);
                if (mod?._id) {
                    setExpandedModuleIds(prev => new Set([...prev, mod._id.toString()]));
                }
                if (les) {
                    loadLesson(mod._id, les._id, data);
                }
            }
        } catch (err) {
            console.warn('Backend curriculum query notice:', err);
            // Check course-wise fallback curriculum
            const fallback = getCourseWiseDefaultCurriculum(courseId);
            if (fallback) {
                setCurriculum(fallback);
                const mod = fallback.modules?.[0];
                const les = mod?.lessons?.[0];
                setActiveModule(mod);
                if (mod?._id) setExpandedModuleIds(new Set([mod._id.toString()]));
                if (les) {
                    setActiveLesson({
                        lesson: les,
                        nextLesson: mod?.lessons?.[1] ? { moduleId: mod._id, lessonId: mod.lessons[1]._id } : null
                    });
                }
                return;
            }
            if (err.response?.status === 403 || err.response?.data?.isLocked) {
                setAccessDenied(true);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCurriculum();
    }, [courseId]);

    // Client-side queued preloader for the active module's images (current lesson first, then remaining lessons, 2 at a time)
    useEffect(() => {
        if (!activeModule?.lessons?.length || !curriculum) return;
        let cancelled = false;

        const currCode = (curriculum?.code || '').toUpperCase();
        const currTitle = (curriculum?.title || '').toLowerCase();
        const currCat = (curriculum?.category || '').toUpperCase();
        const isCppCurr = isCppCourse || currCat === 'C++' || currCode.includes('CPP') || currTitle.includes('c++');
        const isCCurr = !isCppCurr && (isCCourse || currCat === 'C' || (currCode.startsWith('C-') && !currCode.startsWith('CPP-')) || currTitle.includes("programming in 'c'") || currTitle.includes('programming in c') || currTitle.includes('c systems'));
        const isPythonCurr = isPythonCourse || currCat === 'PYTHON' || currCode.includes('PY') || currTitle.includes('python');
        const isDsaCurr = isDsaCourse || currCat === 'DSA' || currCode.includes('DSA') || currTitle.includes('data structure') || currTitle.includes('algorithm');

        const getEnrichedContent = (lessonObj) => {
            let enrichment = null;
            if (isCppCurr) enrichment = getCppEnrichmentForLesson(activeModule, lessonObj);
            else if (isPythonCurr) enrichment = getPythonEnrichmentForLesson(activeModule, lessonObj);
            else if (isCCurr) enrichment = getCEnrichmentForLesson(activeModule, lessonObj);
            else if (isDsaCurr) enrichment = getDsaEnrichmentForLesson(activeModule, lessonObj);
            return enrichment?.content || lessonObj?.content || '';
        };

        const currentId = activeLesson?.lesson?._id?.toString();
        const orderedLessons = [
            ...activeModule.lessons.filter(l => l._id?.toString() === currentId),
            ...activeModule.lessons.filter(l => l._id?.toString() !== currentId),
        ];

        const queue = [];
        const seen = new Set();
        for (const les of orderedLessons) {
            const content = getEnrichedContent(les);
            for (const m of content.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
                const raw = (m[1] || '').trim();
                if (!raw.startsWith('/images/')) continue;
                const url = getSupabaseImageUrl(raw);
                if (!seen.has(url)) {
                    seen.add(url);
                    queue.push(url);
                }
            }
        }

        if (!queue.length) return;

        let idx = 0;
        const CONCURRENCY = 2;
        const loadNext = () => {
            if (cancelled || idx >= queue.length) return;
            const url = queue[idx++];
            const img = new Image();
            img.decoding = 'async';
            const done = () => {
                if (!cancelled) loadNext();
            };
            img.onload = () => {
                if (typeof img.decode === 'function') {
                    img.decode().catch(() => {}).finally(done);
                } else {
                    done();
                }
            };
            img.onerror = done;
            img.src = url;
        };

        const timer = setTimeout(() => {
            for (let w = 0; w < Math.min(CONCURRENCY, queue.length); w++) {
                loadNext();
            }
        }, 150);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [activeModule?._id, activeLesson?.lesson?._id, curriculum]);

    // Load specific lesson content with sequential lock verification
    const loadLesson = async (modId, lesId, curriculumOverride = null) => {
        const curr = curriculumOverride || curriculum;

        const applyFrontendEnrichment = (matchedMod, lessonObj) => {
            if (!lessonObj) return lessonObj;
            const currCode = (curr?.code || '').toUpperCase();
            const currTitle = (curr?.title || '').toLowerCase();
            const currCat = (curr?.category || '').toUpperCase();

            const isCppCurr = isCppCourse || currCat === 'C++' || currCode.includes('CPP') || currTitle.includes('c++');
            const isCCurr = !isCppCurr && (isCCourse || currCat === 'C' || (currCode.startsWith('C-') && !currCode.startsWith('CPP-')) || currTitle.includes("programming in 'c'") || currTitle.includes('programming in c') || currTitle.includes('c systems'));
            const isPythonCurr = isPythonCourse || currCat === 'PYTHON' || currCode.includes('PY') || currTitle.includes('python');
            const isDsaCurr = isDsaCourse || currCat === 'DSA' || currCode.includes('DSA') || currTitle.includes('data structure') || currTitle.includes('algorithm');

            let enrichment = null;
            if (isCppCurr) enrichment = getCppEnrichmentForLesson(matchedMod, lessonObj);
            else if (isPythonCurr) enrichment = getPythonEnrichmentForLesson(matchedMod, lessonObj);
            else if (isCCurr) enrichment = getCEnrichmentForLesson(matchedMod, lessonObj);
            else if (isDsaCurr) enrichment = getDsaEnrichmentForLesson(matchedMod, lessonObj);

            if (!enrichment) return lessonObj;
            return {
                ...lessonObj,
                content: enrichment.content || lessonObj.content,
                codeSnippets: enrichment.codeSnippets?.length ? enrichment.codeSnippets : lessonObj.codeSnippets,
                aiSummary: enrichment.aiSummary || lessonObj.aiSummary
            };
        };

        const resolveLocalLesson = () => {
            if (!curr?.modules) return false;
            const matchedMod = curr.modules.find(m => m._id.toString() === modId.toString());
            const rawMatchedLes = matchedMod?.lessons?.find(l => l._id.toString() === lesId.toString());
            if (!rawMatchedLes) return false;
            const matchedLes = applyFrontendEnrichment(matchedMod, rawMatchedLes);
            const nextLesIdx = (matchedMod.lessons || []).findIndex(l => l._id.toString() === lesId.toString()) + 1;
            const nextLes = matchedMod.lessons?.[nextLesIdx];
            setActiveModule(matchedMod);
            setActiveLesson({
                lesson: matchedLes,
                nextLesson: nextLes ? { moduleId: modId, lessonId: nextLes._id } : null
            });
            const defaultLang = isCCourse ? 'c' : isCppCourse ? 'cpp' : isJavaCourse ? 'java' : isDsaCourse ? 'cpp' : 'python';
            setPlaygroundLang(defaultLang);
            if (matchedLes.codeSnippets?.[0]?.code) {
                setPlaygroundCode(matchedLes.codeSnippets[0].code);
            } else {
                setPlaygroundCode(getStarterCode(defaultLang, cleanLessonTitle(matchedLes.title)));
            }
            return true;
        };

        try {
            setContentLoading(true);
            setLockedNotice(null);
            setQuizResult(null);
            setSelectedAnswers({});
            if (modId) {
                setExpandedModuleIds(prev => new Set([...prev, modId.toString()]));
                if (curr?.modules) {
                    const matchedMod = curr.modules.find(m => m._id.toString() === modId.toString());
                    if (matchedMod) setActiveModule(matchedMod);
                }
            }

            const isObjectId = (val) => /^[a-f\d]{24}$/i.test(String(val || ''));
            if (!isObjectId(courseId) || !isObjectId(modId) || !isObjectId(lesId)) {
                if (resolveLocalLesson()) return;
            }

            const res = await api.get(`/courses/${courseId}/modules/${modId}/lessons/${lesId}`);
            if (res.data.success) {
                const payload = res.data.data;
                const matchedMod = curr?.modules?.find(m => m._id.toString() === modId?.toString());
                if (payload?.lesson) {
                    payload.lesson = applyFrontendEnrichment(matchedMod, payload.lesson);
                }
                setActiveLesson(payload);
                const defaultLang = isCCourse ? 'c' : isCppCourse ? 'cpp' : isJavaCourse ? 'java' : isDsaCourse ? 'cpp' : 'python';
                setPlaygroundLang(defaultLang);
                if (payload.lesson?.codeSnippets?.[0]?.code) {
                    setPlaygroundCode(payload.lesson.codeSnippets[0].code);
                } else if (payload.lesson) {
                    setPlaygroundCode(getStarterCode(defaultLang, cleanLessonTitle(payload.lesson.title)));
                }
            }
        } catch (err) {
            if (resolveLocalLesson()) return;
            if (err.response?.data?.code === 'CONTENT_LOCKED') {
                setLockedNotice(err.response.data.msg);
            } else {
                console.error('Failed to load lesson:', err);
            }
        } finally {
            setContentLoading(false);
        }
    };

    // Mark current lesson completed & proceed sequentially
    const handleMarkComplete = async () => {
        if (!activeModule || !activeLesson) return;
        const lesId = activeLesson.lesson._id;
        triggeredLessons.current.add(lesId.toString());
        await markLessonAsCompleted(activeModule._id, lesId);

        if (activeLesson.nextLesson?.lessonId) {
            loadLesson(activeLesson.nextLesson.moduleId, activeLesson.nextLesson.lessonId);
        }
    };

    // Text-to-speech toggle with decreased volume (35% default gentle reading volume)
    const [speechVolume, setSpeechVolume] = useState(0.35);
    const toggleSpeech = () => {
        if (!window.speechSynthesis) return;
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
        } else {
            const textToSpeak = activeLesson?.lesson?.content?.replace(/[`#*_]/g, '') || activeLesson?.lesson?.title;
            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            utterance.volume = speechVolume; // Decreased soft volume
            utterance.rate = 0.95;           // Natural, comfortable pace
            utterance.onend = () => setIsSpeaking(false);
            utterance.onerror = () => setIsSpeaking(false);
            window.speechSynthesis.speak(utterance);
            setIsSpeaking(true);
        }
    };

    // Stop speech & load persisted personal notes when switching lessons
    useEffect(() => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
        }
        if (!currentLessonId) {
            setLessonNote('');
            return;
        }
        try {
            const allNotes = getLocalLessonNotes(userStorageId);
            setLessonNote(allNotes[`${courseId}_${currentLessonId}`] || '');
            setNoteSavedAt(null);
        } catch {
            setLessonNote('');
        }
        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, [courseId, currentLessonId, userStorageId]);

    const handleNoteChange = (value) => {
        setLessonNote(value);
        if (!currentLessonId) return;
        try {
            const allNotes = getLocalLessonNotes(userStorageId);
            allNotes[`${courseId}_${currentLessonId}`] = value;
            setLocalLessonNotes(userStorageId, allNotes);
            setNoteSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        } catch { /* ignore storage errors */ }
    };

    // Execute playground code (Tab 5) via Interactive Terminal + Judge0
    const handleRunPlaygroundCode = (stdinOverride = '') => {
        playgroundTerminalRef.current?.run({
            source_code: playgroundCode,
            language: playgroundLang || courseDefaultLang,
            stdin: typeof stdinOverride === 'string' ? stdinOverride : '',
        });
    };

    // ── Exam Environment Lifecycle & Handlers ────────────────────────────────
    // Exam Timer Countdown
    useEffect(() => {
        if (examStage !== 'in_progress' || examTimeLeft === null) return;
        if (examTimeLeft <= 0) {
            handleSubmitQuiz();
            return;
        }
        const timer = setInterval(() => {
            setExamTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmitQuiz();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [examStage, examTimeLeft]);

    // Fullscreen state listener for optional visual comfort toggle
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsExamFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    const formatExamTime = (secs) => {
        if (secs === null || isNaN(secs) || secs < 0) return '00:00';
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const toggleExamFullscreen = () => {
        if (!document.fullscreenElement) {
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen().catch(() => { });
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen().catch(() => { });
            }
        }
    };

    const handleStartExam = () => {
        const timeLimit = activeModule?.quiz?.timeLimitMinutes || 15;
        setExamTimeLeft(timeLimit * 60);
        setExamStage('in_progress');
        setCurrentQIndex(0);
        setSelectedAnswers({});
        setMarkedForReview({});
        setExamViolations([]);
        setQuizResult(null);
        if (mainScrollRef.current) {
            mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleExitQuiz = () => {
        setShowExitConfirmModal(false);
        setShowSubmitConfirmModal(false);
        setExamStage('briefing');
        setActiveTab('content');
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => { });
        }
    };

    const handleRetakeExam = () => {
        setExamStage('briefing');
        setSelectedAnswers({});
        setMarkedForReview({});
        setExamViolations([]);
        setQuizResult(null);
        setCurrentQIndex(0);
    };

    // Submit Quiz / Exam (Tab 3)
    const handleSubmitQuiz = async () => {
        if (!activeModule) return;
        setSubmittingQuiz(true);
        try {
            const res = await api.post(`/courses/${courseId}/modules/${activeModule._id}/quiz/submit`, {
                answers: selectedAnswers,
                violationsCount: examViolations.length
            });
            if (res.data.success) {
                setQuizResult(res.data.data);
                setExamStage('result');
                if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => { });
                }
                // Refresh curriculum if quiz passed to unlock next module
                if (res.data.data.passed) {
                    fetchCurriculum();
                }
            }
        } catch (err) {
            console.error('Error submitting quiz:', err);
        } finally {
            setSubmittingQuiz(false);
            setShowSubmitConfirmModal(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[460px] p-5 bg-[var(--bg-page)]">
                <div className="w-13 h-13 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center mb-3.5 shadow-2xs">
                    <BookOpen className="w-5 h-5 text-[var(--color-primary)] animate-pulse" />
                </div>
                <h3 className="text-sm font-bold text-[var(--text-heading)] tracking-tight mb-1">Loading Curriculum</h3>
                <p className="text-xs text-[var(--text-muted)] max-w-xs text-center mb-5 leading-relaxed">Preparing interactive code visualizers and lessons...</p>
                <div className="w-40 h-1.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-full overflow-hidden relative">
                    <div className="absolute inset-y-0 w-16 bg-[var(--color-primary)] rounded-full animate-loader-bar" />
                </div>
            </div>
        );
    }

    if (accessDenied) {
        return (
            <div className="max-w-xl mx-auto my-12 p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center shadow-[var(--shadow-card)] space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/12 text-amber-600 dark:text-amber-300 border border-amber-500/30 flex items-center justify-center mx-auto">
                    <Lock className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-extrabold text-[var(--text-heading)]">Access Restricted: Course Allocation Required</h2>
                <p className="text-xs text-[var(--text-muted)] font-medium leading-relaxed">
                    This course has not been allocated to your account or institution by an administrator yet. Please contact your college administrator to activate access to this curriculum track.
                </p>
                <div className="pt-2">
                    <Link
                        to="/student/courses"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] no-underline transition-all shadow-2xs"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Back to Courses Catalog</span>
                    </Link>
                </div>
            </div>
        );
    }

    const lessonData = activeLesson?.lesson;
    const totalModulesCount = (curriculum?.modules || []).length;
    const completedModulesCount = (curriculum?.modules || []).filter(m => getModuleLessonStatus(m).isCompleted).length;
    const isCourseCertificateUnlocked = totalModulesCount > 0 && completedModulesCount === totalModulesCount;
    const cleanLessonTitle = (title) => {
        if (!title) return 'Lesson Overview';
        let t = String(title).trim();
        t = t.replace(/^Module\s+\d+:\s*/i, '');
        t = t.replace(/^Part\s+[A-Z]\s*[-:.]\s*/i, '');
        t = t.replace(/^Mini-Project\s*[-:.]\s*/i, '');
        t = t.replace(/^\d+(\.\d+)*\s*[-:.)]?\s*/, '');
        t = t.replace(/\s*\(Lab\s*\d+\)/gi, '');
        return t.trim() || 'Lesson Overview';
    };

    return (
        <div className="app-shell flex-col flex-1 font-sans bg-[var(--bg-page)] text-[var(--text-body)]">

            {/* ── Main Layout: Docked Smart Syllabus Rail + Full-Width Content ─────────────── */}
            <div className="flex-1 flex flex-row overflow-hidden relative">

                {/* Desktop Collapsed Mini Progress Rail (visible on lg+ when sidebar is collapsed) */}
                {!sidebarOpen && (
                    <aside
                        className="hidden lg:flex flex-col items-center w-14 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 gap-2.5 max-h-[calc(100vh-64px)] z-20 select-none"
                        aria-label="Module Quick Rail"
                    >
                        <button
                            type="button"
                            onClick={() => toggleSidebar(true)}
                            className="w-9 h-9 rounded-xl flex items-center justify-center bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)] hover:bg-[var(--color-accent-soft)] hover:border-[var(--border-strong)] transition-all cursor-pointer shrink-0"
                            title="Expand Syllabus Sidebar"
                        >
                            <PanelLeftOpen className="w-4 h-4" />
                        </button>

                        <div className="w-6 h-px bg-[var(--border-subtle)] shrink-0" />

                        <div className="flex-1 w-full overflow-y-auto px-2 space-y-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {(curriculum?.modules || []).map((mod, modIdx) => {
                                const isActiveMod = activeModule?._id?.toString() === mod._id.toString();
                                const moduleNum = mod.orderIndex || (modIdx + 1);
                                return (
                                    <button
                                        key={mod._id}
                                        type="button"
                                        onClick={() => {
                                            toggleSidebar(true);
                                            setExpandedModuleIds(prev => {
                                                const next = new Set(prev);
                                                next.add(mod._id.toString());
                                                return next;
                                            });
                                        }}
                                        title={`Module ${moduleNum}: ${(mod.title || '').replace(/^Module\s*\d+:\s*/i, '')}`}
                                        className={`relative w-10 h-9 mx-auto rounded-xl flex items-center justify-center text-[11px] font-bold transition-all cursor-pointer border ${isActiveMod
                                            ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-[var(--color-primary)] shadow-xs'
                                            : mod.isCompleted
                                                ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                                                : mod.isLocked
                                                    ? 'bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border-subtle)] opacity-60'
                                                    : 'bg-[var(--bg-elevated)] text-[var(--text-heading)] border-[var(--border-subtle)] hover:border-[var(--color-primary)]'
                                            }`}
                                    >
                                        <span>M{moduleNum}</span>
                                        {mod.isCompleted && !isActiveMod && (
                                            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-surface)]" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <div
                            className="w-10 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center shrink-0"
                            title={`Course Progress: ${curriculum?.overallPercentage || 0}%`}
                        >
                            <span className="text-[10px] font-extrabold text-[var(--color-primary)] font-mono">
                                {curriculum?.overallPercentage || 0}%
                            </span>
                        </div>
                    </aside>
                )}

                {/* Mobile Backdrop overlay when drawer is open */}
                {sidebarOpen && (
                    <div
                        onClick={() => toggleSidebar(false)}
                        className="lg:hidden fixed inset-0 top-16 bg-black/40 backdrop-blur-[1px] z-40 transition-opacity animate-fadeIn"
                    />
                )}

                {/* Docked Syllabus Sidebar (325px Desktop lg+ / Slide-over Drawer Mobile) */}
                {sidebarOpen && (
                    <aside
                        className="fixed top-16 left-0 bottom-0 z-50 w-[325px] max-w-[88vw] lg:static lg:z-10 lg:w-[325px] lg:shrink-0 lg:max-h-[calc(100vh-64px)] bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] shadow-2xl lg:shadow-none flex flex-col transition-all duration-200"
                    >
                        {/* Header info */}
                        <div className="p-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70">
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                                <h2 className="font-heading text-sm font-bold text-[var(--text-heading)] leading-snug line-clamp-1 m-0">
                                    {curriculum?.title}
                                </h2>
                                <button
                                    type="button"
                                    onClick={() => toggleSidebar(false)}
                                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-surface)] cursor-pointer border-0 bg-transparent shrink-0"
                                    title="Collapse sidebar to mini rail"
                                >
                                    <PanelLeftClose className="w-4 h-4 hidden lg:block" />
                                    <X className="w-4 h-4 lg:hidden" />
                                </button>
                            </div>
                            <div className="flex items-center justify-between text-[11px] mt-1.5 font-medium text-[var(--text-muted)]">
                                <span>Progress: <strong className="text-[var(--text-heading)]">{curriculum?.overallPercentage || 0}%</strong></span>
                                <span>{curriculum?.modules?.length || 0} Modules</span>
                            </div>
                            <div className="h-1.5 rounded-full overflow-hidden mt-1.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                                <div
                                    className="h-full rounded-full transition-all duration-300 bg-[var(--color-primary)]"
                                    style={{ width: `${curriculum?.overallPercentage || 0}%` }}
                                />
                            </div>

                            {/* Quick Topic Search */}
                            <div className="relative mt-2.5">
                                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                                <input
                                    type="text"
                                    value={sidebarSearch}
                                    onChange={(e) => setSidebarSearch(e.target.value)}
                                    placeholder="Search modules or topics..."
                                    className="w-full pl-8 pr-7 py-1.5 text-xs rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-heading)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary)]"
                                />
                                {sidebarSearch && (
                                    <button
                                        type="button"
                                        onClick={() => setSidebarSearch('')}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-heading)] bg-transparent border-0 p-0 cursor-pointer"
                                        title="Clear search"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                )}
                            </div>

                            {/* Expand / Collapse All Toggle */}
                            <div className="flex items-center justify-between text-[11px] pt-2.5 mt-2.5 border-t border-[var(--border-subtle)] text-[var(--text-muted)] font-medium">
                                <span className="uppercase tracking-wider font-bold text-[10px]">Curriculum Syllabus</span>
                                <button
                                    type="button"
                                    onClick={toggleAllModules}
                                    className="text-[var(--color-primary)] font-semibold text-[11px] cursor-pointer hover:underline bg-transparent border-0 p-0"
                                >
                                    {expandedModuleIds.size === (curriculum?.modules?.length || 0) ? 'Collapse All' : 'Expand All'}
                                </button>
                            </div>
                        </div>

                        {/* Expandable Module Accordion Tree */}
                        <div className="flex-1 overflow-y-auto p-3 space-y-2">
                            {(curriculum?.modules || []).filter((mod) => {
                                const q = sidebarSearch.trim().toLowerCase();
                                if (!q) return true;
                                const modMatch = (mod.title || '').toLowerCase().includes(q);
                                const lessonMatch = (mod.lessons || []).some(l => (l.title || '').toLowerCase().includes(q));
                                return modMatch || lessonMatch;
                            }).map((mod, modIdx) => {
                                const q = sidebarSearch.trim().toLowerCase();
                                const isExpanded = q ? true : expandedModuleIds.has(mod._id.toString());
                                const isActiveMod = activeModule?._id?.toString() === mod._id.toString();
                                const cleanTitle = (mod.title || '').replace(/^Module\s*\d+:\s*/i, '');
                                const moduleNum = mod.orderIndex || (modIdx + 1);
                                const visibleLessons = q
                                    ? (mod.lessons || []).filter(l => (l.title || '').toLowerCase().includes(q) || (mod.title || '').toLowerCase().includes(q))
                                    : (mod.lessons || []);

                                return (
                                    <div
                                        key={mod._id}
                                        className={`rounded-xl border transition-all ${isActiveMod
                                            ? 'bg-[var(--bg-surface)] dark:bg-[#11222A] border-[var(--border-strong)] dark:border-[#284B57]'
                                            : 'bg-[var(--bg-surface)] dark:bg-[#0E1C23] border-[var(--border-subtle)] dark:border-[#1B313B] hover:border-[var(--border-strong)]'
                                            }`}
                                    >
                                        {/* Clickable Module Dropdown Header */}
                                        <button
                                            type="button"
                                            onClick={() => toggleModuleExpand(mod._id)}
                                            className="w-full flex items-center justify-between p-2.5 text-left transition-colors rounded-xl cursor-pointer hover:bg-[var(--bg-elevated)]/60"
                                        >
                                            <div className="flex items-start gap-2 min-w-0 pr-2">
                                                <span className={`p-0.5 rounded-md transition-transform shrink-0 mt-0.5 ${isExpanded ? 'text-[var(--color-primary)]' : 'text-[var(--text-muted)]'}`}>
                                                    {isExpanded ? (
                                                        <ChevronDown className="w-4 h-4" />
                                                    ) : (
                                                        <ChevronRight className="w-4 h-4" />
                                                    )}
                                                </span>
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-1.5 mb-0.5">
                                                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                                            Module {moduleNum}
                                                        </span>
                                                        {mod.isCompleted ? (
                                                            <span className="text-[9px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 px-1.5 py-0.2 rounded border border-emerald-500/30">
                                                                Done
                                                            </span>
                                                        ) : mod.isLocked ? (
                                                            <span className="text-[9px] font-bold text-[var(--text-muted)] bg-[var(--bg-surface)] px-1.5 py-0.2 rounded">
                                                                Locked
                                                            </span>
                                                        ) : (
                                                            <span className="text-[9px] font-bold text-[var(--color-primary)] bg-[var(--color-accent-soft)] px-1.5 py-0.2 rounded">
                                                                {mod.progressPercent || 0}%
                                                            </span>
                                                        )}
                                                    </div>
                                                    <h3 className="font-heading text-xs font-bold text-[var(--text-heading)] leading-snug line-clamp-2 m-0">
                                                        {cleanTitle}
                                                    </h3>
                                                </div>
                                            </div>

                                            <div className="shrink-0 flex items-center pl-1">
                                                {mod.isCompleted ? (
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                                ) : mod.isLocked ? (
                                                    <Lock className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                                                ) : (
                                                    <span className="text-[10px] font-medium text-[var(--text-muted)]">
                                                        {mod.lessons?.length || 0} topics
                                                    </span>
                                                )}
                                            </div>
                                        </button>

                                        {/* Sub-topics list (collapsible) */}
                                        {isExpanded && (
                                            <div className="px-2.5 pb-2.5 pt-0.5">
                                                <div className="space-y-1">
                                                    {visibleLessons.map((les, lIdx) => {
                                                        const isSelected = lessonData?._id?.toString() === les._id?.toString();
                                                        return (
                                                            <button
                                                                key={les._id}
                                                                type="button"
                                                                onClick={() => {
                                                                    setActiveModule(mod);
                                                                    loadLesson(mod._id, les._id);
                                                                    if (window.innerWidth < 1024) setSidebarOpen(false);
                                                                }}
                                                                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-full text-xs transition-all cursor-pointer ${isSelected
                                                                    ? 'bg-[var(--primary)] text-[var(--on-primary)] font-semibold shadow-xs'
                                                                    : 'text-[var(--text-body)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-elevated)] font-medium'
                                                                    }`}
                                                            >
                                                                <div className="flex items-center gap-2 min-w-0 pr-2">
                                                                    <span className={`text-[11px] font-mono shrink-0 ${isSelected ? 'opacity-90' : 'text-[var(--text-muted)]'}`}>
                                                                        {(les.orderIndex || (lIdx + 1))}.
                                                                    </span>
                                                                    <span className="truncate leading-tight">{cleanLessonTitle(les.title)}</span>
                                                                </div>

                                                                <div className="shrink-0">
                                                                    {les.isCompleted ? (
                                                                        <CheckCircle2 className={`w-3.5 h-3.5 ${isSelected ? 'text-current' : 'text-emerald-500'}`} />
                                                                    ) : (
                                                                        <div className={`w-3.5 h-3.5 rounded-full border-[1.75px] ${isSelected ? 'border-current/80' : 'border-[var(--border-strong)]'}`} />
                                                                    )}
                                                                </div>
                                                            </button>
                                                        );
                                                    })}

                                                    {/* Module Quiz Sub-topic if present */}
                                                    {(mod.quiz || mod.hasQuiz) && (() => {
                                                        const modStatus = getModuleLessonStatus(mod);
                                                        const isQuizPassed = mod.quizPassed || (curriculum?.quizAttempts || []).some(qa => qa.moduleId?.toString() === mod._id?.toString() && qa.passed);
                                                        const isLocked = !modStatus.isCompleted;

                                                        return (
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setActiveModule(mod);
                                                                    setActiveTab('quiz');
                                                                    setExamStage('briefing');
                                                                    setSelectedAnswers({});
                                                                    setQuizResult(null);
                                                                    if (mainScrollRef.current) mainScrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
                                                                    if (window.innerWidth < 1024) setSidebarOpen(false);
                                                                }}
                                                                className={`w-full flex items-center justify-between text-left px-2.5 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${activeTab === 'quiz' && isActiveMod
                                                                    ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] font-bold shadow-xs'
                                                                    : isLocked
                                                                        ? 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)] font-medium'
                                                                        : isQuizPassed
                                                                            ? 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 font-semibold'
                                                                            : 'text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)] font-semibold'
                                                                    }`}
                                                            >
                                                                <div className="flex items-center gap-2 min-w-0">
                                                                    {isLocked ? (
                                                                        <Lock className="w-3.5 h-3.5 shrink-0 text-[var(--text-muted)]" />
                                                                    ) : isQuizPassed ? (
                                                                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                                                                    ) : (
                                                                        <Award className="w-3.5 h-3.5 shrink-0" />
                                                                    )}
                                                                    <span className="truncate">{mod.quiz?.title || mod.quizTitle || 'Knowledge Exam'}</span>
                                                                </div>
                                                                <span className={`text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded ${activeTab === 'quiz' && isActiveMod
                                                                    ? 'bg-white/20'
                                                                    : isLocked
                                                                        ? 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                                                                        : isQuizPassed
                                                                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                                                            : 'bg-[var(--color-accent-soft)] text-[var(--color-primary)]'
                                                                    }`}>
                                                                    {isLocked ? `Locked ${modStatus.completedCount}/${modStatus.totalCount}` : isQuizPassed ? 'Passed' : 'Exam Ready'}
                                                                </span>
                                                            </button>
                                                        );
                                                    })()}

                                                    {/* Module Assessment Sub-topic if present */}
                                                    {(mod.assessment || mod.hasAssessment) && (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setActiveModule(mod);
                                                                setActiveTab('assessment');
                                                                if (window.innerWidth < 1024) setSidebarOpen(false);
                                                            }}
                                                            className={`w-full flex items-center justify-between text-left px-2.5 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${activeTab === 'assessment' && isActiveMod
                                                                ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] font-bold shadow-xs'
                                                                : 'text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)] font-semibold'
                                                                }`}
                                                        >
                                                            <div className="flex items-center gap-2 min-w-0">
                                                                <Code2 className="w-3.5 h-3.5 shrink-0" />
                                                                <span className="truncate">{mod.assessment?.title || mod.assessmentTitle || 'Practical Assessment'}</span>
                                                            </div>
                                                            <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[var(--color-accent-soft)] text-[var(--color-primary)]">
                                                                Test
                                                            </span>
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {/* ── Course Completion Certificate at end of modules ── */}
                            {totalModulesCount > 0 && (
                                <div className="pt-2 mt-2 border-t border-[var(--border-subtle)]">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setActiveTab('certificate');
                                            if (mainScrollRef.current) mainScrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
                                            if (window.innerWidth < 1024) setSidebarOpen(false);
                                        }}
                                        className={`w-full flex items-center justify-between gap-2 p-3 rounded-xl border text-left transition-all cursor-pointer ${activeTab === 'certificate'
                                            ? isCourseCertificateUnlocked
                                                ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                                                : 'bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-primary-text)] shadow-sm'
                                            : isCourseCertificateUnlocked
                                                ? 'bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/15 text-[var(--text-heading)]'
                                                : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${activeTab === 'certificate'
                                                ? 'bg-white/20 text-white'
                                                : isCourseCertificateUnlocked
                                                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                                                    : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                                                }`}>
                                                {isCourseCertificateUnlocked ? <Award className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                                            </div>
                                            <div className="min-w-0">
                                                <div className={`text-xs font-bold truncate ${activeTab === 'certificate' ? 'text-current' : 'text-[var(--text-heading)]'}`}>
                                                    Course Certificate
                                                </div>
                                                <div className="text-[10px] font-semibold mt-0.5 opacity-80">
                                                    {isCourseCertificateUnlocked
                                                        ? '100% Complete • Ready'
                                                        : `Locked • ${completedModulesCount}/${totalModulesCount} Modules`}
                                                </div>
                                            </div>
                                        </div>
                                        <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full shrink-0 bg-[var(--color-accent-soft)]">
                                            {isCourseCertificateUnlocked ? 'View' : 'Locked'}
                                        </span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </aside>
                )}

                {/* ── Main Full-Width Learning & Visualizer Area ── */}
                <main
                    ref={mainScrollRef}
                    onScroll={handleScroll}
                    className="flex-1 min-w-0 w-full flex flex-col overflow-y-auto max-h-[calc(100vh-64px)] px-3 sm:px-4 pb-6 pt-0 bg-[var(--bg-page)]"
                >

                    {/* Content Locked Notification if applicable */}
                    {lockedNotice ? (
                        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center max-w-xl mx-auto my-12 space-y-4 shadow-xs">
                            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
                                <Lock className="w-6 h-6" />
                            </div>
                            <h3 className="font-heading text-lg font-bold text-[var(--text-heading)]">Sequential Content Locked</h3>
                            <p className="text-sm text-[var(--text-body)] leading-relaxed font-medium">{lockedNotice}</p>
                            <p className="text-xs text-[var(--text-muted)]">
                                HiGen Labs enforces sequential module progression. Complete preceding lessons and achieve the minimum quiz passing score to unlock this module.
                            </p>
                        </div>
                    ) : contentLoading ? (
                        <div className="flex flex-col h-64 items-center justify-center space-y-3">
                            <div className="hl-spinner w-8 h-8" />
                            <p className="text-xs text-[var(--text-muted)] font-mono">Loading lesson...</p>
                        </div>
                    ) : (
                        <div className="w-full">

                            {/* ── Top Utility Bar (Sidebar Toggle, Breadcrumb, Theme Switch, Mark Completed CTA) ── */}
                            {examStage !== 'in_progress' && activeTab !== 'certificate' && (() => {
                                const mods = curriculum?.modules || [];
                                const flatLessons = [];
                                for (const m of mods) {
                                    for (const l of (m.lessons || [])) {
                                        flatLessons.push({ moduleId: m._id, lessonId: l._id });
                                    }
                                }
                                const curIdx = flatLessons.findIndex(item => item.lessonId?.toString() === lessonData?._id?.toString());
                                const prevLessonTarget = curIdx > 0 ? flatLessons[curIdx - 1] : null;
                                const isCurrentLessonDone = Boolean(currentLessonDoc?.isCompleted);
                                const cleanModName = (activeModule?.title || '').replace(/^Module\s*\d+:\s*/i, '');

                                return (
                                    <>
                                        <div className="pt-2.5 pb-2">
                                            <div className="px-3.5 sm:px-4 py-2 bg-[var(--bg-surface)] rounded-[14px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] flex flex-wrap items-center justify-between gap-2.5">
                                                {/* Left: Sidebar Toggle + Breadcrumb */}
                                                <div className="flex items-center gap-2.5 min-w-0">
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleSidebar()}
                                                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] text-xs font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] hover:border-[var(--border-strong)] transition-all cursor-pointer border border-[var(--border-subtle)] shrink-0"
                                                        title={sidebarOpen ? 'Collapse syllabus sidebar' : 'Expand syllabus sidebar'}
                                                    >
                                                        {sidebarOpen ? (
                                                            <PanelLeftClose className="w-4 h-4 text-[var(--color-primary)] hidden lg:block" />
                                                        ) : (
                                                            <PanelLeftOpen className="w-4 h-4 text-[var(--color-primary)] hidden lg:block" />
                                                        )}
                                                        <Menu className="w-4 h-4 text-[var(--color-primary)] lg:hidden" />
                                                        <span className="hidden sm:inline">{sidebarOpen ? 'Syllabus' : 'Expand Syllabus'}</span>
                                                    </button>

                                                    <div className="hidden md:flex items-center gap-1.5 text-xs text-[var(--text-muted)] min-w-0">
                                                        <span className="font-semibold text-[var(--text-heading)] truncate max-w-[140px]">{courseDomainName}</span>
                                                        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                                                        <span className="truncate max-w-[180px]">M{activeModule?.orderIndex || 1}: {cleanModName || 'Module'}</span>
                                                        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${isCurrentLessonDone
                                                            ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
                                                            : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                                                            }`}>
                                                            {isCurrentLessonDone ? '✓ Completed' : 'In Progress'}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Right: Prev/Next + Light/Dark Theme Switch + Mark Completed CTA */}
                                                <div className="flex items-center gap-2 shrink-0">
                                                    {prevLessonTarget && (
                                                        <button
                                                            type="button"
                                                            onClick={() => loadLesson(prevLessonTarget.moduleId, prevLessonTarget.lessonId)}
                                                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] text-xs font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
                                                            title="Previous Topic"
                                                        >
                                                            <ChevronLeft className="w-3.5 h-3.5" />
                                                            <span className="hidden sm:inline">Prev</span>
                                                        </button>
                                                    )}
                                                    {activeLesson?.nextLesson && (
                                                        <button
                                                            type="button"
                                                            onClick={() => loadLesson(activeLesson.nextLesson.moduleId, activeLesson.nextLesson.lessonId)}
                                                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] text-xs font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
                                                            title="Next Topic"
                                                        >
                                                            <span className="hidden sm:inline">Next</span>
                                                            <ChevronRight className="w-3.5 h-3.5" />
                                                        </button>
                                                    )}

                                                    <ThemeToggle className="h-8 w-8" />

                                                    <button
                                                        type="button"
                                                        onClick={handleMarkComplete}
                                                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[10px] text-xs font-semibold transition-all shadow-xs cursor-pointer border ${isCurrentLessonDone
                                                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35 hover:bg-emerald-500/20'
                                                            : 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent hover:bg-[var(--color-primary-hover)]'
                                                            }`}
                                                    >
                                                        {isCurrentLessonDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                                                        <span>{isCurrentLessonDone ? 'Completed' : 'Mark Completed'}</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* ── Hero Header Card (.bg-hero) ── */}
                                        <div className="bg-hero p-5 sm:p-6 mb-3">
                                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                                <div className="min-w-0 space-y-2">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--color-accent-soft)] border border-[var(--border-strong)] text-[var(--color-primary)] text-[10px] font-bold uppercase tracking-widest">
                                                            Module {activeModule?.orderIndex || 1} • Topic {currentLessonDoc?.orderIndex || 1}
                                                        </span>
                                                        {hasVisualizer && (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-[10px] font-semibold">
                                                                <Check className="w-3 h-3" />
                                                                Interactive Visualizer
                                                            </span>
                                                        )}
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] text-[10px] font-semibold">
                                                            {courseDomainName}{cleanModName ? ` • ${cleanModName}` : ''}
                                                        </span>
                                                    </div>
                                                    <h1 className="font-heading text-xl sm:text-[26px] font-extrabold tracking-tight text-[var(--text-heading)] leading-tight m-0">
                                                        {cleanLessonTitle(lessonData?.title) || 'Lesson Overview'}
                                                    </h1>
                                                </div>

                                                {/* Listen (TTS) Button */}
                                                <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
                                                    <button
                                                        type="button"
                                                        onClick={toggleSpeech}
                                                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-[10px] text-xs font-semibold transition-all cursor-pointer border ${isSpeaking
                                                            ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-[var(--color-primary)] shadow-sm'
                                                            : 'bg-[var(--bg-surface)] text-[var(--text-heading)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
                                                            }`}
                                                        title={isSpeaking ? 'Stop reading aloud' : 'Listen to lesson summary (Text-to-Speech)'}
                                                    >
                                                        {isSpeaking ? (
                                                            <>
                                                                <Square className="w-3.5 h-3.5 fill-current animate-pulse" />
                                                                <span>Stop Audio</span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Volume2 className="w-4 h-4 text-[var(--color-primary)]" />
                                                                <span>Listen</span>
                                                            </>
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                );
                            })()}

                            {/* ── 6-Tab Pill Navigation Bar ── */}
                            {examStage !== 'in_progress' && activeTab !== 'certificate' && (
                                <div className="pt-1.5 pb-3">
                                    <div className="p-1.5 bg-[var(--bg-surface)] rounded-[14px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                                        <nav className="flex items-center gap-1.5 min-w-max" aria-label="Lesson Tabs">
                                            {[
                                                { id: 'content', label: 'Lesson Content', icon: BookOpen },
                                                ...(hasVisualizer
                                                    ? [{ id: 'visualizer', label: 'Interactive Visualizer', icon: PlayCircle, badge: 'LIVE' }]
                                                    : isDsaCourse
                                                        ? [{ id: 'visualizer', label: 'Interactive Visualizer', icon: PlayCircle, badge: 'SOON' }]
                                                        : []),
                                                ...(isPythonCourse
                                                    ? [{ id: 'exercises', label: 'Exercises & Solutions', icon: Terminal }]
                                                    : [{ id: 'summary', label: 'Summary & Notes', icon: FileText }]),
                                                { id: 'quiz', label: 'Knowledge Quiz', icon: HelpCircle },
                                                { id: 'assessment', label: 'Interview Questions', icon: Briefcase },
                                                { id: 'code', label: `${courseLangLabel} Playground`, icon: Code2 },
                                            ].map((tab) => {
                                                const isCurrent = activeTab === tab.id;
                                                const TabIcon = tab.icon;
                                                return (
                                                    <button
                                                        key={tab.id}
                                                        type="button"
                                                        onClick={() => setActiveTab(tab.id)}
                                                        className={`group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all cursor-pointer border ${isCurrent
                                                            ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-[var(--color-primary)] shadow-xs'
                                                            : 'bg-transparent text-[var(--text-secondary)] border-transparent hover:text-[var(--text-heading)] hover:bg-[var(--bg-elevated)]'
                                                            }`}
                                                    >
                                                        <TabIcon className={`w-3.5 h-3.5 transition-colors ${isCurrent ? 'text-current' : 'text-[var(--text-muted)] group-hover:text-[var(--text-heading)]'}`} />
                                                        <span>{tab.label}</span>
                                                        {tab.badge && (
                                                            <span className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded-full ${isCurrent
                                                                ? 'bg-white/20 text-current'
                                                                : 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
                                                                }`}>
                                                                {tab.badge}
                                                            </span>
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </nav>
                                    </div>
                                </div>
                            )}

                            {/* ── TAB 1: Content ─────── */}
                            {activeTab === 'content' && (() => {
                                const fullRawMd = lessonData?.content || '';
                                const exSplitMatch = isPythonCourse
                                    ? fullRawMd.match(/\n(?:---\s*\n+)?##\s+(?:Exercises|Practice Exercises)\b/i)
                                    : null;
                                const rawMd = exSplitMatch
                                    ? fullRawMd.slice(0, exSplitMatch.index).trim()
                                    : fullRawMd;
                                const contentSnippets = isPythonCourse
                                    ? (lessonData?.codeSnippets || []).filter(cs => !/^Solution:/i.test(cs.title || '') && !/solution\.py$/i.test(cs.title || ''))
                                    : (lessonData?.codeSnippets || []);

                                return (
                                    <div className="space-y-4 text-sm text-[var(--text-body)] leading-relaxed animate-fadeInUp">

                                        <div
                                            className="bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] p-4 sm:p-6 shadow-[var(--shadow-card)] lesson-markdown-body max-w-none space-y-4"
                                            onClick={(e) => {
                                                const img = e.target.closest('img[data-lesson-image="true"]');
                                                if (img) {
                                                    setFocusedImage({ src: img.getAttribute('src'), alt: img.getAttribute('alt') || 'Diagram' });
                                                }
                                            }}
                                        >
                                            <div dangerouslySetInnerHTML={{
                                                __html: renderMarkdownContent(
                                                    isCppCourse && activeModule?.orderIndex >= 3 && rawMd
                                                        ? rawMd.replace(
                                                            /^(\s*#{1,4}\s+)\d+\.(\d+\b)/gm,
                                                            (_, hashes, topicNum) => `${hashes}${activeModule.orderIndex}.${topicNum}`
                                                        )
                                                        : isDsaCourse && activeModule?.orderIndex && lessonOrder && rawMd
                                                            ? rawMd.replace(
                                                                /^(\s*#{1,4}\s+)\d+\.\d+\b/m,
                                                                (_, hashes) => `${hashes}${activeModule.orderIndex}.${lessonOrder}`
                                                            )
                                                            : rawMd
                                                )
                                            }} />
                                        </div>

                                        {contentSnippets.length > 0 && (
                                            <div id="live-code-demo" className="space-y-4 pt-2 scroll-mt-36">
                                                <h3 className="font-heading font-bold text-[var(--text-heading)] tracking-tight" style={{ fontSize: 'var(--course-h3-size)' }}>Live Code Demonstration</h3>
                                                {contentSnippets.map((cs, idx) => (
                                                    <LiveCodeDemo key={idx} snippet={cs} />
                                                ))}
                                            </div>
                                        )}

                                        <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                                            <span className="text-xs text-[var(--text-muted)] font-medium">
                                                Finished reading this lesson?
                                            </span>
                                            <button
                                                onClick={handleMarkComplete}
                                                className="flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-all shadow-xs cursor-pointer border-0"
                                            >
                                                <Check className="w-4 h-4" />
                                                <span>Mark as Completed &amp; Continue</span>
                                            </button>
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* ── TAB: Interactive Code Visualizer (Protected Logic + Theme Bridge) ─────── */}
                            {activeTab === 'visualizer' && !hasVisualizer && isDsaCourse && (
                                <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-8 text-center space-y-3 animate-fadeInUp">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 mx-auto flex items-center justify-center">
                                        <PlayCircle className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-base font-bold text-[var(--text-heading)]">Visualization coming soon</h3>
                                    <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
                                        An interactive visualization for <span className="font-semibold">{currentLessonDoc?.title || 'this topic'}</span> is not yet available. Review the Lesson Content, Code Playground, and Summary tabs to master this concept.
                                    </p>
                                </div>
                            )}
                            {activeTab === 'visualizer' && hasVisualizer && (
                                <VisualizerErrorBoundary key={visualizerType}>
                                    <div className="animate-fadeInUp visualizer-theme-bridge">
                                        {visualizerType === 'python-intro-history' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonIntroHistoryVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-unique-features' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonUniqueFeaturesVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-2-vs-3' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <Python2VsPython3Visualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-setup-first' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonSetupFirstProgramVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-syntax-indentation' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonSyntaxIndentationVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-comments' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonCommentsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-variables' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonVariablesVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-datatypes-numbers' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonDataTypesNumbersVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-strings' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonStringsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-booleans-comparison' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonBooleansComparisonVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'python-operators-expressions' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <PythonOperatorsExpressionsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'decision' && <DecisionVisualizer />}
                                        {visualizerType === 'while' && <WhileLoopVisualizer />}
                                        {visualizerType === 'for' && <ForLoopVisualizer />}
                                        {visualizerType === 'loop-control' && <LoopControlVisualizer />}
                                        {visualizerType === 'list' && <ListVisualizer />}
                                        {visualizerType === 'copy-trap' && <CopyTrapVisualizer />}
                                        {visualizerType === 'generator' && <GeneratorVisualizer />}
                                        {visualizerType === 'tuple' && <TupleVisualizer />}
                                        {visualizerType === 'dict-hashmap' && <DictHashMapVisualizer />}
                                        {visualizerType === 'dict-methods' && <DictMethodsVisualizer />}
                                        {visualizerType === 'set-ops' && <SetOperationsVisualizer />}
                                        {visualizerType === 'set-theory' && <SetTheoryVisualizer />}
                                        {visualizerType === 'file-read' && <FileReadVisualizer />}
                                        {visualizerType === 'file-write' && <FileWriteVisualizer />}
                                        {visualizerType === 'structured-data' && <StructuredDataVisualizer />}
                                        {visualizerType === 'pickle-binary' && <PickleBinaryVisualizer />}
                                        {visualizerType === 'builtin-functions' && <BuiltinFunctionsVisualizer />}
                                        {visualizerType === 'args-kwargs' && <ArgsKwargsVisualizer />}
                                        {visualizerType === 'scope-lambda' && <ScopeLambdaVisualizer />}
                                        {visualizerType === 'recursion-decorator' && <RecursionDecoratorVisualizer />}
                                        {visualizerType === 'modules-packages' && <ModulesPackagesVisualizer />}
                                        {visualizerType === 'oop-overview' && <OOPOverviewVisualizer />}
                                        {visualizerType === 'constructor-self' && <ConstructorSelfVisualizer />}
                                        {visualizerType === 'class-vs-instance-vars' && <ClassVsInstanceVarsVisualizer />}
                                        {visualizerType === 'method-types-access' && <MethodTypesAccessVisualizer />}
                                        {visualizerType === 'inheritance-polymorphism' && <InheritancePolymorphismVisualizer />}
                                        {visualizerType === 'abstract-class' && <AbstractClassVisualizer />}
                                        {visualizerType === 'error-classification' && <ErrorClassificationVisualizer />}
                                        {visualizerType === 'try-except-else-finally' && <TryExceptElseFinallyVisualizer />}
                                        {visualizerType === 'standard-exceptions' && <StandardExceptionsVisualizer />}
                                        {visualizerType === 'custom-exceptions' && <CustomExceptionsVisualizer />}
                                        {visualizerType === 'regex-symbols' && <RegexSymbolsVisualizer />}
                                        {visualizerType === 'match-search-fullmatch' && <MatchSearchFullmatchVisualizer />}
                                        {visualizerType === 'findall-sub' && <FindallSubVisualizer />}
                                        {visualizerType === 'greedy-lazy-validation' && <GreedyLazyValidationVisualizer />}
                                        {visualizerType === 'processes-threads-gil' && <ProcessesVsThreadsGILVisualizer />}
                                        {visualizerType === 'threading-module' && <ThreadingModuleVisualizer />}
                                        {visualizerType === 'thread-synchronization' && <ThreadSynchronizationVisualizer />}
                                        {visualizerType === 'semaphores-queues' && <SemaphoresQueuesVisualizer />}
                                        {visualizerType === 'deadlocks-daemon' && <DeadlocksDaemonVisualizer />}
                                        {visualizerType === 'database-drivers' && <DatabaseDriversVisualizer />}
                                        {visualizerType === 'database-connection' && <DatabaseConnectionVisualizer />}
                                        {visualizerType === 'ddl-operations' && <DDLOperationsVisualizer />}
                                        {visualizerType === 'dml-insert-injection' && <DMLInsertSQLInjectionVisualizer />}
                                        {visualizerType === 'read-queries' && <ReadQueriesVisualizer />}
                                        {visualizerType === 'ddl-dml-sqlite' && <DDLvsDMLSqlite3Visualizer />}
                                        {visualizerType === 'numpy-intro-arrays' && <NumpyIntroArraysVisualizer />}
                                        {visualizerType === 'numpy-indexing-ufuncs' && <NumpyIndexingUfuncsVisualizer />}
                                        {visualizerType === 'numpy-processing-file-io' && <NumpyProcessingFileIOVisualizer />}
                                        {visualizerType === 'pandas-series-dataframes' && <PandasSeriesDataFramesVisualizer />}
                                        {visualizerType === 'pandas-loc-iloc-alignment' && <PandasLocIlocAlignmentVisualizer />}
                                        {visualizerType === 'pandas-stats-groupby-missing' && <PandasStatsGroupbyMissingVisualizer />}
                                        {visualizerType === 'matplotlib-visual-analytics' && <MatplotlibVisualAnalyticsVisualizer />}
                                        {visualizerType === 'student-results-project' && <StudentResultsProjectVisualizer />}

                                        {/* Course-Wise Specialized Visualizers for non-Python tracks */}
                                        {visualizerType === 'dsa-intro-programming' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaIntroToProgrammingVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-variables-types-operators' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaVariablesTypesOperatorsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-control-flow' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaControlFlowVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-functions-modular' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaFunctionsModularVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-memory-pointers' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaMemoryPointersVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-problem-solving' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaProblemSolvingVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-array-problem-solving' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaArrayProblemSolvingVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-string-subseq-unique' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaStringSubseqUniqueVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-linked-list-advanced' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaLinkedListAdvancedVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-advanced-backtracking' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaAdvancedBacktrackingVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-stack-using-queues' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaStackUsingQueuesVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-monotonic-stack' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaMonotonicStackVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-sliding-window-queue' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaSlidingWindowQueueVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-bounds-insert-matrix-search' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaBoundsInsertMatrixSearchVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-binary-search-apps' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaBinarySearchAppsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-median-sorted-arrays' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaMedianSortedArraysVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-bloom-filter' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaBloomFilterVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-timsort-bounds' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaTimSortAndBoundsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-bst-validation-pred-succ' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaBstValidationPredSuccVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-tree-views-boundary' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaTreeViewsBoundaryVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-root-to-leaf-max-path' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaRootToLeafMaxPathVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-heap-intro-array' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaHeapIntroArrayVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-heap-operations' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaHeapOperationsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-priority-queue' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaPriorityQueueVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-heap-problem-solving' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaHeapProblemSolvingVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-binomial-fibonacci-heap' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaBinomialFibonacciHeapVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-graph-intro-terminology' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaGraphIntroTerminologyVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-graph-representation' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaGraphRepresentationVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-directed-graph-topo-scc' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaDirectedGraphTopoSccVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-shortest-path' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaShortestPathVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-mst-dsu-bridges' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaMstDsuBridgesVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-greedy-intro' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaGreedyIntroVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-classic-greedy' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaClassicGreedyVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-greedy-applications' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaGreedyApplicationsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-dp-intro-memo-tab' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaDpIntroMemoTabVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-one-dim-dp' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaOneDimDpVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-two-dim-grid-dp' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaTwoDimGridDpVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-knapsack-subset-dp' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaKnapsackSubsetDpVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-sequence-string-dp' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaSequenceStringDpVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-sequence-string-dp-2' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaSequenceStringDpPart2Visualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-advanced-dp' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaAdvancedDpVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-balanced-trees' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaBalancedTreesVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-trie-prefix-tree' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaTriePrefixTreeVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-segment-tree-lazy' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaSegmentTreeLazyVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-fenwick-sparse-table' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaFenwickSparseTableVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-skip-list-suffix' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaSkipListSuffixVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-advanced-techniques' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaAdvancedTechniquesVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-number-theory' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaNumberTheoryVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-modular-combinatorics' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaModularCombinatoricsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-induction-invariants' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaInductionInvariantsVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-complexity-classes' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaComplexityClassesVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'dsa-network-flow' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <DsaNetworkFlowVisualizer />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'course-dsa' && (
                                            <DSAVisualizer
                                                activeLesson={activeLesson}
                                                currentLessonDoc={currentLessonDoc}
                                                currentModule={currentModule}
                                                moduleNumber={moduleNumber}
                                                lessonOrder={lessonOrder}
                                            />
                                        )}
                                        {visualizerType === 'course-ml' && <MachineLearningVisualizer />}
                                        {visualizerType === 'course-dl' && <DeepLearningVisualizer />}
                                        {visualizerType === 'course-genai' && <GenerativeAIVisualizer />}
                                        {visualizerType === 'course-agentic' && <AgenticAIVisualizer />}
                                        {/* Dedicated C Systems Visualizers (Modules 2 - 11) */}
                                        {visualizerType === 'c-tokens' && <CTokensVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-control' && <CControlVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-loops' && <CLoopVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-arrays-strings' && <CArraysStringsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-functions' && <CFunctionsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-pointers' && <CPointersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-struct-union' && <CStructUnionVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-file-handling' && <CFileHandlingVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-dynamic-memory' && <CDynamicMemoryVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'c-storage-preprocessor' && <CStoragePreprocessorVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}

                                        {/* Dedicated C++ Visualizers (Modules 1 - 10) */}
                                        {visualizerType === 'cpp-intro' && <CppIntroVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-program-structure' && <CppProgramStructureVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-execution-debug' && <CppExecutionDebugVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-oop-foundations' && <CppOopFoundationsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-oop-features' && <CppOopFeaturesVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-keywords-identifiers' && <CppKeywordsIdentifiersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-variables' && <CppVariablesVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-data-types' && <CppDataTypesVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-constants' && <CppConstantsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-operators' && <CppOperatorsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-operator-precedence' && <CppOperatorPrecedenceVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-scope-lifetime' && <CppScopeLifetimeVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-struct-union-enum' && <CppStructUnionEnumVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-conditionals' && <CppConditionalsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-for-loop' && <CppForLoopVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-while-dowhile' && <CppWhileDoWhileVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-increment-decrement' && <CppIncrementDecrementVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-io-cast-ternary' && <CppIoCastTernaryVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-patterns-math-loops' && <CppPatternsMathLoopsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-arrays' && <CppArraysVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-strings' && <CppStringsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-pointers' && <CppPointersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-smart-pointers' && <CppSmartPointersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-call-return-by-ref' && <CppCallReturnByRefVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-overloading-default-args' && <CppOverloadingDefaultArgsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-inline-function' && <CppInlineFunctionVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-recursion-lambda' && <CppRecursionLambdaVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-classes-access-specifiers' && <CppClassesAccessSpecifiersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-data-members-functions' && <CppDataMembersFunctionsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-array-of-objects' && <CppArrayOfObjectsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-static-members' && <CppStaticMembersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-friend-functions' && <CppFriendFunctionsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-managing-console-io' && <CppManagingConsoleIoVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-stream-classes' && <CppStreamClassesVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-formatted-unformatted-io' && <CppFormattedUnformattedIoVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-manipulators' && <CppManipulatorsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-constructor-concept' && <CppConstructorConceptVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-constructor-types' && <CppConstructorTypesVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-new-delete-memory' && <CppNewDeleteMemoryVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-destructor-usage' && <CppDestructorUsageVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-operator-overloading-lab' && <CppOperatorOverloadingVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-friend-operator-overloading' && <CppFriendOperatorOverloadingVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-inheritance-types' && <CppInheritanceTypesVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-virtual-abstract-base' && <CppVirtualAbstractBaseVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-derived-ctor-dtor' && <CppDerivedConstructorDestructorVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-virtual-functions' && <CppVirtualFunctionsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-intro-oop' && <CppIntroOOPVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-control-basics' && <CppControlBasicsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-tokens' && <CppTokensVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-classes-objects' && <CppClassesObjectsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-functions' && <CppFunctionsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-constructors' && <CppConstructorsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-operator-overload' && <CppOperatorOverloadingVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-inheritance' && <CppInheritanceVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-files' && <CppFileHandlingVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-file-operations' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppFileOperationsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-file-pointer' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppFilePointerVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-random-access-update' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppRandomAccessUpdateVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-exception-classes' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppExceptionClassesVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-try-catch' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppTryCatchVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-throw-keyword' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppThrowKeywordVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-templates-generic' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppTemplatesGenericVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-sequence-containers' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppSequenceContainersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-associative-hash-adapters' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppAssociativeHashAdaptersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-iterators-algorithms' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppIteratorsAlgorithmsVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-modern-features' && (
                                            <Suspense fallback={<div className="p-6 text-xs font-mono text-slate-400">Loading visualizer...</div>}>
                                                <CppModernFeaturesVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />
                                            </Suspense>
                                        )}
                                        {visualizerType === 'cpp-exceptions' && <CppExceptionHandlingVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-arrays-pointers' && <CppArraysPointersVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}
                                        {visualizerType === 'cpp-templates-stl' && <CppTemplatesSTLVisualizer activeLesson={activeLesson} lessonOrder={lessonOrder} lessonTitle={currentLessonDoc?.title} />}

                                        {visualizerType === 'course-c' && <CSystemsVisualizer />}
                                        {visualizerType === 'course-cpp' && <ModernCppVisualizer />}
                                        {visualizerType === 'course-java' && <JavaEnterpriseVisualizer />}
                                    </div>
                                </VisualizerErrorBoundary>
                            )}

                            {/* ── TAB 3 (Python): Exercises & Solutions ─────── */}
                            {activeTab === 'exercises' && isPythonCourse && (() => {
                                const fullRawMd = lessonData?.content || '';
                                const exMatch = fullRawMd.match(/##\s+(?:Exercises|Practice Exercises)\b[\s\S]*/i);
                                const exercisesMd = exMatch ? exMatch[0].trim() : '';
                                const solutionSnippets = (lessonData?.codeSnippets || []).filter(
                                    cs => /^Solution:/i.test(cs.title || '') || /solution\.py$/i.test(cs.title || '')
                                );

                                return (
                                    <div className="space-y-4 text-sm text-[var(--text-body)] leading-relaxed animate-fadeInUp">
                                        {exercisesMd ? (
                                            <div className="bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] p-4 sm:p-6 shadow-[var(--shadow-card)] lesson-markdown-body max-w-none">
                                                <div dangerouslySetInnerHTML={{ __html: renderMarkdownContent(exercisesMd) }} />
                                            </div>
                                        ) : (
                                            <div className="info-card text-xs text-[var(--text-muted)]">
                                                All practice scripts for this topic are available in the Lesson Content tab.
                                            </div>
                                        )}

                                        {solutionSnippets.length > 0 && (
                                            <div className="space-y-4 pt-2">
                                                <h3 className="font-heading font-bold text-[var(--text-heading)] tracking-tight" style={{ fontSize: 'var(--course-h3-size)' }}>
                                                    Run Reference Solutions
                                                </h3>
                                                {solutionSnippets.map((cs, idx) => (
                                                    <LiveCodeDemo key={idx} snippet={cs} />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })()}

                            {/* ── TAB 3: Summary & Notes (Cheat-Sheet + Personal Notes) ─────── */}
                            {activeTab === 'summary' && (() => {
                                const aiSum = lessonData?.aiSummary;
                                const summaryText = typeof aiSum === 'string'
                                    ? aiSum
                                    : (aiSum?.summary || aiSum?.overview || '');
                                const keyTakeaways = Array.isArray(aiSum?.keyTakeaways) ? aiSum.keyTakeaways : [];
                                const coreConcepts = Array.isArray(aiSum?.coreConcepts) ? aiSum.coreConcepts : [];
                                const fallbackBullets = !summaryText && keyTakeaways.length === 0 && lessonData?.content
                                    ? lessonData.content
                                        .split('\n')
                                        .map(line => line.trim())
                                        .filter(line => /^[-*]\s+/.test(line) || /^#{2,3}\s+/.test(line))
                                        .slice(0, 10)
                                        .map(line => line.replace(/^[-*#]+\s+/, '').replace(/\*\*/g, ''))
                                    : [];

                                return (
                                    <div className="grid-2 animate-fadeInUp">
                                        {/* Left Card: Cheat-Sheet Summary & Key Takeaways */}
                                        <div className="info-card space-y-4">
                                            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                                                <div className="flex items-center gap-2">
                                                    <Sparkles className="w-4 h-4 text-[var(--color-primary)]" />
                                                    <h3 className="font-heading text-sm font-bold text-[var(--text-heading)] m-0">
                                                        Lesson Cheat-Sheet &amp; Summary
                                                    </h3>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={toggleSpeech}
                                                    className="btn-outline btn-sm"
                                                >
                                                    <Volume2 className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                                                    <span>{isSpeaking ? 'Stop Audio' : 'Listen'}</span>
                                                </button>
                                            </div>

                                            {summaryText && (
                                                <div className="callout text-xs sm:text-[13.5px] leading-relaxed">
                                                    {summaryText}
                                                </div>
                                            )}

                                            {keyTakeaways.length > 0 && (
                                                <div className="space-y-2">
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] m-0">
                                                        Key Takeaways
                                                    </h4>
                                                    <ul className="space-y-2 pl-0 list-none m-0">
                                                        {keyTakeaways.map((point, idx) => (
                                                            <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--text-body)]">
                                                                <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                                                                <span>{point}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {coreConcepts.length > 0 && (
                                                <div className="space-y-2">
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] m-0">
                                                        Core Concepts
                                                    </h4>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {coreConcepts.map((concept, idx) => (
                                                            <span
                                                                key={idx}
                                                                className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]"
                                                            >
                                                                {concept}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {fallbackBullets.length > 0 && (
                                                <div className="space-y-2">
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] m-0">
                                                        Topic Highlights
                                                    </h4>
                                                    <ul className="space-y-2 pl-0 list-none m-0">
                                                        {fallbackBullets.map((item, idx) => (
                                                            <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--text-body)]">
                                                                <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {!summaryText && keyTakeaways.length === 0 && coreConcepts.length === 0 && fallbackBullets.length === 0 && (
                                                <p className="text-xs text-[var(--text-muted)] italic m-0">
                                                    Review the Lesson Content tab and capture your own key takeaways in the Personal Study Notes panel.
                                                </p>
                                            )}
                                        </div>

                                        {/* Right Card: Personal Study Notes (localStorage persisted) */}
                                        <div className="info-card flex flex-col gap-3">
                                            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="w-4 h-4 text-[var(--color-primary)]" />
                                                    <h3 className="font-heading text-sm font-bold text-[var(--text-heading)] m-0">
                                                        Personal Study Notes
                                                    </h3>
                                                </div>
                                                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                                                    {noteSavedAt ? `Saved at ${noteSavedAt}` : 'Auto-saved locally'}
                                                </span>
                                            </div>
                                            <textarea
                                                value={lessonNote}
                                                onChange={(e) => handleNoteChange(e.target.value)}
                                                placeholder="Write your notes, formulas, edge cases, or interview reminders for this topic..."
                                                rows={10}
                                                className="w-full flex-1 min-h-[220px] p-3 rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs sm:text-[13px] text-[var(--text-heading)] placeholder:text-[var(--text-muted)] leading-relaxed focus:outline-none focus:border-[var(--color-primary)] resize-y"
                                            />
                                            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                                                <span>{lessonNote.length} characters</span>
                                                {lessonNote && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleNoteChange('')}
                                                        className="text-rose-600 dark:text-rose-400 hover:underline bg-transparent border-0 p-0 cursor-pointer font-semibold"
                                                    >
                                                        Clear Notes
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* ── TAB 4: Proctored Examination / Module Quiz ────────────────────── */}
                            {activeTab === 'quiz' && (() => {
                                const activeModStatus = getModuleLessonStatus(activeModule);
                                const questions = activeModule?.quiz?.questions || [];
                                const totalQuestions = questions.length;
                                const currentQ = questions[currentQIndex];
                                const isCompleted = activeModStatus.isCompleted;

                                // CASE 1: MODULE NOT COMPLETED -> LOCKED BARRIER
                                if (!isCompleted) {
                                    return (
                                        <div className="space-y-4 animate-fadeInUp">
                                            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-5 shadow-[var(--shadow-card)] text-center max-w-2xl mx-auto space-y-4">
                                                <div className="w-16 h-16 rounded-2xl bg-amber-500/12 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-600 dark:text-amber-300">
                                                    <ShieldAlert className="w-8 h-8" />
                                                </div>
                                                <div>
                                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-muted)] text-xs font-bold uppercase tracking-wider mb-2 border border-[var(--border-subtle)]">
                                                        <Lock className="w-3.5 h-3.5" /> Examination Locked
                                                    </div>
                                                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-[var(--text-heading)] tracking-tight">
                                                        Complete All Module Topics to Unlock Exam
                                                    </h2>
                                                    <p className="text-xs sm:text-sm text-[var(--text-body)] mt-2 max-w-lg mx-auto leading-relaxed">
                                                        Academic regulations require students to complete and understand every lesson in <strong>{activeModule?.title}</strong> before taking the timed knowledge examination.
                                                    </p>
                                                </div>

                                                <div className="bg-[var(--bg-elevated)] rounded-2xl p-4 border border-[var(--border-subtle)] text-left space-y-2">
                                                    <div className="flex items-center justify-between text-xs font-bold text-[var(--text-heading)]">
                                                        <span>Module Completion Progress</span>
                                                        <span className="font-mono text-[var(--color-primary)]">{activeModStatus.completedCount} of {activeModStatus.totalCount} completed ({activeModStatus.percent}%)</span>
                                                    </div>
                                                    <div className="w-full bg-[var(--bg-surface)] h-2 rounded-full overflow-hidden border border-[var(--border-subtle)]">
                                                        <div
                                                            className="bg-[var(--color-primary)] h-full rounded-full transition-all duration-500"
                                                            style={{ width: `${activeModStatus.percent}%` }}
                                                        />
                                                    </div>
                                                    {activeModStatus.nextLesson && (
                                                        <p className="text-[11px] text-[var(--text-muted)] pt-1 m-0">
                                                            Next required topic: <span className="font-semibold text-[var(--text-heading)]">{cleanLessonTitle(activeModStatus.nextLesson.title)}</span>
                                                        </p>
                                                    )}
                                                </div>

                                                <div>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            if (activeModStatus.nextLesson) {
                                                                setActiveLesson({ lesson: activeModStatus.nextLesson });
                                                                setActiveTab('content');
                                                            }
                                                        }}
                                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] font-semibold text-xs shadow-xs transition-all cursor-pointer border-0"
                                                    >
                                                        <span>Continue Learning Next Topic</span>
                                                        <ArrowRight className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                }

                                // CASE 2: NO QUIZ QUESTIONS AVAILABLE
                                if (!questions || questions.length === 0) {
                                    return (
                                        <div className="p-5 text-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl space-y-2">
                                            <HelpCircle className="w-8 h-8 text-[var(--color-primary)] mx-auto" />
                                            <h4 className="text-sm font-bold text-[var(--text-heading)]">No Examination Configured for this Module</h4>
                                            <p className="text-xs text-[var(--text-muted)] font-medium">Continue studying lessons or project exercises in this module.</p>
                                        </div>
                                    );
                                }

                                // CASE 3: EXAM STAGE === 'result' (SCORECARD & COMPREHENSIVE REVIEW)
                                if (examStage === 'result' && quizResult) {
                                    return (
                                        <div className="space-y-4 animate-fadeInUp">
                                            <div className={`p-6 sm:p-5 rounded-3xl border space-y-4 ${quizResult.passed
                                                ? 'bg-emerald-500/10 border-emerald-500/30'
                                                : 'bg-amber-500/10 border-amber-500/30'
                                                }`}>
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${quizResult.passed ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                                                            }`}>
                                                            {quizResult.passed ? <Award className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                                                        </div>
                                                        <div>
                                                            <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full ${quizResult.passed ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                                                                }`}>
                                                                {quizResult.passed ? 'PASSED & CERTIFIED' : 'ATTEMPT COMPLETED — NEEDS REVIEW'}
                                                            </span>
                                                            <h2 className="text-xl sm:text-2xl font-extrabold mt-1 text-[var(--text-heading)]">
                                                                {quizResult.passed ? 'Congratulations! Examination Cleared' : 'Passing Threshold Not Met'}
                                                            </h2>
                                                            <p className="text-xs sm:text-sm text-[var(--text-body)] mt-0.5 m-0">
                                                                {quizResult.passed
                                                                    ? 'You demonstrated comprehensive mastery over this module. Next curriculum module has been unlocked!'
                                                                    : `Passing criteria is ${activeModule.quiz?.passingScorePercent || 60}%. Review explanations below and retry.`}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-3 shrink-0">
                                                        <div className="bg-[var(--bg-elevated)] p-3.5 rounded-xl border border-[var(--border-subtle)] text-center shadow-2xs">
                                                            <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase block">Total Score</span>
                                                            <span className="text-xl font-extrabold text-[var(--text-heading)]">{quizResult.score} / {quizResult.maxScore}</span>
                                                        </div>
                                                        <div className="bg-[var(--bg-elevated)] p-3.5 rounded-xl border border-[var(--border-subtle)] text-center shadow-2xs">
                                                            <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase block">Percentage</span>
                                                            <span className={`text-xl font-extrabold ${quizResult.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                                                {quizResult.percentage}%
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="bg-[var(--bg-elevated)] p-3.5 rounded-2xl border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                                                    <div className="flex items-center gap-2 text-[var(--text-body)] font-medium">
                                                        <RotateCcw className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                                        <span><strong>Unlimited Attempts:</strong> Practice anytime to review missed questions and achieve full mastery.</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={handleRetakeExam}
                                                            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer border-0"
                                                        >
                                                            <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                                                        </button>
                                                        <button
                                                            onClick={() => setActiveTab('content')}
                                                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-[var(--text-heading)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:bg-[var(--color-accent-soft)] transition-all flex items-center gap-1.5 cursor-pointer"
                                                        >
                                                            Back to Lessons →
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <h3 className="text-sm font-bold text-[var(--text-heading)] uppercase tracking-wider flex items-center gap-2">
                                                    <BookOpen className="w-4 h-4 text-[var(--color-primary)]" />
                                                    Comprehensive Question Solutions &amp; Explanation
                                                </h3>

                                                {questions.map((q, idx) => {
                                                    const rev = quizResult.review?.[idx];
                                                    const isQCorrect = rev?.isCorrect;
                                                    return (
                                                        <div key={idx} className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-3">
                                                            <div className="flex items-start justify-between gap-4">
                                                                <div className="flex items-center gap-2.5">
                                                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${isQCorrect ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                                                                        }`}>
                                                                        {idx + 1}
                                                                    </span>
                                                                    <h4 className="text-sm font-bold text-[var(--text-heading)] m-0">{q.questionText}</h4>
                                                                </div>
                                                                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${isQCorrect ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' : 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30'
                                                                    }`}>
                                                                    {isQCorrect ? `+${q.marks || 5} Marks` : '0 Marks'}
                                                                </span>
                                                            </div>

                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                                                                <div className={`p-3 rounded-xl border ${isQCorrect ? 'bg-emerald-500/10 border-emerald-500/30 text-[var(--text-heading)]' : 'bg-rose-500/10 border-rose-500/30 text-[var(--text-heading)]'
                                                                    }`}>
                                                                    <span className="block font-bold text-[10px] uppercase opacity-75">Your Answer:</span>
                                                                    <span className="font-semibold">{rev?.studentAnswer || 'Not Attempted'}</span>
                                                                </div>
                                                                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[var(--text-heading)]">
                                                                    <span className="block font-bold text-[10px] uppercase opacity-75">Correct Answer:</span>
                                                                    <span className="font-semibold">{rev?.correctAnswer || q.correctAnswer}</span>
                                                                </div>
                                                            </div>

                                                            {rev?.explanation && (
                                                                <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl text-xs text-[var(--text-body)]">
                                                                    <strong className="text-[var(--color-primary)] block mb-0.5">Explanation:</strong>
                                                                    {rev.explanation}
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                }

                                // CASE 4: EXAM STAGE === 'briefing' (PRE-QUIZ OVERVIEW & STUDY TIPS)
                                if (examStage === 'briefing') {
                                    const timeLimit = activeModule?.quiz?.timeLimitMinutes || 15;
                                    const passingScore = activeModule?.quiz?.passingScorePercent || 60;

                                    return (
                                        <div className="space-y-4 animate-fadeInUp max-w-3xl mx-auto">
                                            {/* Hero Header */}
                                            <div className="bg-[#1B2A36] text-[#F7F4F3] rounded-3xl p-6 sm:p-5 shadow-md border border-[var(--border-subtle)] space-y-4">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9DB6C9]/20 border border-[#9DB6C9]/30 text-[#9DB6C9] text-xs font-bold uppercase tracking-wider">
                                                        <Award className="w-3.5 h-3.5" /> Module Knowledge Quiz
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                                                        <RotateCcw className="w-3.5 h-3.5" /> Unlimited Attempts
                                                    </span>
                                                </div>
                                                <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#F7F4F3]">
                                                    {activeModule?.quiz?.title || `${activeModule.title} Knowledge Quiz`}
                                                </h2>
                                                <p className="text-xs sm:text-sm text-[#D6E1EA] leading-relaxed max-w-2xl">
                                                    Test and reinforce your understanding of the concepts covered in this module. Take your time, learn from explanations, and re-attempt as many times as you like.
                                                </p>

                                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                                                    <div className="bg-[#263B4D] p-3 rounded-xl border border-white/10">
                                                        <span className="text-[10px] text-[#9DB6C9] font-bold uppercase block">Time Limit</span>
                                                        <span className="text-base font-bold text-[#F7F4F3] flex items-center gap-1.5 mt-0.5">
                                                            <Clock className="w-4 h-4 text-[#9DB6C9]" /> {timeLimit} Mins
                                                        </span>
                                                    </div>
                                                    <div className="bg-[#263B4D] p-3 rounded-xl border border-white/10">
                                                        <span className="text-[10px] text-[#9DB6C9] font-bold uppercase block">Passing Score</span>
                                                        <span className="text-base font-bold text-emerald-300 flex items-center gap-1.5 mt-0.5">
                                                            <Award className="w-4 h-4 text-emerald-400" /> {passingScore}%
                                                        </span>
                                                    </div>
                                                    <div className="bg-[#263B4D] p-3 rounded-xl border border-white/10">
                                                        <span className="text-[10px] text-[#9DB6C9] font-bold uppercase block">Questions</span>
                                                        <span className="text-base font-bold text-[#F7F4F3] flex items-center gap-1.5 mt-0.5">
                                                            <BookOpen className="w-4 h-4 text-[#9DB6C9]" /> {totalQuestions} MCQs
                                                        </span>
                                                    </div>
                                                    <div className="bg-[#263B4D] p-3 rounded-xl border border-white/10">
                                                        <span className="text-[10px] text-[#9DB6C9] font-bold uppercase block">Attempts Allowed</span>
                                                        <span className="text-base font-bold text-emerald-300 flex items-center gap-1.5 mt-0.5">
                                                            <RotateCcw className="w-4 h-4 text-emerald-400" /> Unlimited
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="bg-[var(--bg-surface)] rounded-3xl p-6 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-4">
                                                <h3 className="font-heading text-sm font-bold text-[var(--text-heading)] uppercase tracking-wider flex items-center gap-2">
                                                    <Sparkles className="w-4 h-4 text-[var(--color-primary)]" /> Quiz Flexibility &amp; Guidelines
                                                </h3>

                                                <div className="space-y-3 text-xs text-[var(--text-body)]">
                                                    {[
                                                        { n: 1, title: 'Unlimited Practice Attempts:', desc: 'You can take this quiz as many times as you like to practice and achieve full mastery.' },
                                                        { n: 2, title: 'Exit Anytime to Review Lessons:', desc: 'You have full flexibility to exit the quiz at any time using the "Exit Quiz" button to revisit lesson notes.' },
                                                        { n: 3, title: 'Comprehensive Solutions & Review:', desc: 'After submitting your answers, you can review detailed step-by-step explanations for each question.' },
                                                    ].map(item => (
                                                        <div key={item.n} className="flex items-start gap-3 p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                                            <span className="w-6 h-6 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-primary)] font-bold flex items-center justify-center shrink-0 text-xs">
                                                                {item.n}
                                                            </span>
                                                            <div>
                                                                <strong className="text-[var(--text-heading)] block">{item.title}</strong>
                                                                {item.desc}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="pt-2 flex items-center justify-between">
                                                    <button
                                                        type="button"
                                                        onClick={() => setActiveTab('content')}
                                                        className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] transition-all cursor-pointer"
                                                    >
                                                        ← Back to Lessons
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={handleStartExam}
                                                        className="px-7 py-2.5 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer border-0"
                                                    >
                                                        <Play className="w-4 h-4 fill-current" />
                                                        <span>Start Module Quiz</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                }

                                // CASE 5: EXAM STAGE === 'in_progress' (FULL-SCREEN DEDICATED QUIZ ENVIRONMENT)
                                const answeredCount = Object.keys(selectedAnswers).filter(k => selectedAnswers[k] !== undefined).length;
                                const markedCount = Object.keys(markedForReview).filter(k => markedForReview[k]).length;
                                const unansweredCount = totalQuestions - answeredCount;
                                const isCurrentMarked = Boolean(markedForReview[currentQIndex]);

                                return (
                                    <div className="fixed inset-0 z-[100] bg-[var(--bg-page)] text-[var(--text-body)] flex flex-col overflow-hidden select-none font-sans">
                                        <header className="h-16 px-4 sm:px-6 flex justify-between items-center z-10 shrink-0 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)] shadow-2xs">
                                            <div className="flex items-center gap-3 min-w-0">
                                                <button
                                                    type="button"
                                                    onClick={() => setShowExitConfirmModal(true)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[var(--text-heading)] bg-[var(--bg-surface)] hover:bg-[var(--color-accent-soft)] transition-all cursor-pointer border border-[var(--border-subtle)] shrink-0"
                                                    title="Exit quiz and return to lessons"
                                                >
                                                    <ChevronLeft className="w-4 h-4" />
                                                    <span>Exit Quiz</span>
                                                </button>

                                                <span className="text-[var(--border-strong)]">|</span>

                                                <img src={companyLogo} alt="HiGen Labs" className="h-7 w-auto object-contain shrink-0" />
                                                <div className="min-w-0">
                                                    <h1 className="font-heading text-sm font-bold text-[var(--text-heading)] leading-tight truncate m-0">
                                                        {activeModule?.quiz?.title || 'Knowledge Quiz'}
                                                    </h1>
                                                    <span className="text-[11px] font-semibold text-[var(--color-primary)] truncate block">
                                                        {curriculum?.title} • {activeModule?.title}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                                                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs sm:text-sm font-bold border ${examTimeLeft !== null && examTimeLeft < 120
                                                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300 animate-pulse'
                                                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--color-primary)]'
                                                    }`}>
                                                    <Clock className="w-3.5 h-3.5" />
                                                    <span>{formatExamTime(examTimeLeft)}</span>
                                                </div>

                                                <ThemeToggle />

                                                <button
                                                    type="button"
                                                    onClick={toggleExamFullscreen}
                                                    className="p-2 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--color-accent-soft)] text-[var(--text-heading)] border border-[var(--border-subtle)] transition-all cursor-pointer"
                                                    title={isExamFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                                                >
                                                    {isExamFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => setShowSubmitConfirmModal(true)}
                                                    className="px-4 py-2 rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] font-bold text-xs shadow-xs transition-all cursor-pointer border-0"
                                                >
                                                    Finish &amp; Submit
                                                </button>
                                            </div>
                                        </header>

                                        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-5">
                                            <div className="max-w-4xl mx-auto space-y-5">
                                                <div className="bg-[var(--bg-surface)] rounded-2xl p-4 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-3">
                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-xs font-bold text-[var(--text-heading)] uppercase tracking-wider">Question Palette:</span>
                                                            <span className="text-xs text-[var(--text-muted)] font-medium">Click any number to jump</span>
                                                        </div>
                                                        <div className="flex items-center gap-3 text-[11px] font-medium text-[var(--text-secondary)]">
                                                            <span className="flex items-center gap-1">
                                                                <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]" /> Answered ({answeredCount})
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Review ({markedCount})
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <span className="w-2.5 h-2.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-strong)]" /> Pending ({unansweredCount})
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        {questions.map((_, qIdx) => {
                                                            const isAns = selectedAnswers[qIdx] !== undefined;
                                                            const isRev = Boolean(markedForReview[qIdx]);
                                                            const isCur = currentQIndex === qIdx;

                                                            return (
                                                                <button
                                                                    key={qIdx}
                                                                    type="button"
                                                                    onClick={() => setCurrentQIndex(qIdx)}
                                                                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center relative ${isCur ? 'ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-[var(--bg-surface)]' : ''
                                                                        } ${isRev
                                                                            ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/40 font-bold'
                                                                            : isAns
                                                                                ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] shadow-xs border-0'
                                                                                : 'bg-[var(--bg-elevated)] text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)]'
                                                                        }`}
                                                                >
                                                                    {qIdx + 1}
                                                                    {isRev && <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-500" />}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                {currentQ && (
                                                    <div className="bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-4">
                                                        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
                                                            <div className="flex items-center gap-2">
                                                                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--color-primary)] font-bold text-xs border border-[var(--border-subtle)]">
                                                                    Question {currentQIndex + 1} of {totalQuestions}
                                                                </span>
                                                                <span className="text-xs font-bold text-[var(--text-muted)]">
                                                                    {currentQ.marks || 5} Marks
                                                                </span>
                                                            </div>

                                                            <button
                                                                type="button"
                                                                onClick={() => setMarkedForReview(prev => ({ ...prev, [currentQIndex]: !prev[currentQIndex] }))}
                                                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 border cursor-pointer ${isCurrentMarked
                                                                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                                                                    : 'bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                                                                    }`}
                                                            >
                                                                <Flag className="w-3.5 h-3.5" />
                                                                <span>{isCurrentMarked ? 'Marked for Review' : 'Mark for Review'}</span>
                                                            </button>
                                                        </div>

                                                        <div className="text-base font-bold text-[var(--text-heading)] leading-relaxed">
                                                            {currentQ.questionText}
                                                        </div>

                                                        <div className="space-y-2.5">
                                                            {(currentQ.options || []).map((opt, optIdx) => {
                                                                const isSelected = selectedAnswers[currentQIndex] === opt;
                                                                const optionLetters = ['A', 'B', 'C', 'D'];
                                                                return (
                                                                    <button
                                                                        key={optIdx}
                                                                        type="button"
                                                                        onClick={() => setSelectedAnswers(prev => ({ ...prev, [currentQIndex]: opt }))}
                                                                        className={`w-full text-left p-4 rounded-xl text-xs font-medium transition-all flex items-center justify-between border cursor-pointer ${isSelected
                                                                            ? 'bg-[var(--color-accent-soft)] border-[var(--color-primary)] text-[var(--text-heading)] shadow-xs'
                                                                            : 'bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)]/50 border-[var(--border-subtle)] text-[var(--text-body)]'
                                                                            }`}
                                                                    >
                                                                        <div className="flex items-center gap-3 min-w-0">
                                                                            <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 border ${isSelected
                                                                                ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                                                                : 'bg-[var(--bg-surface)] text-[var(--text-heading)] border-[var(--border-subtle)]'
                                                                                }`}>
                                                                                {optionLetters[optIdx] || optIdx + 1}
                                                                            </span>
                                                                            <span className="font-semibold text-[var(--text-heading)]">{opt}</span>
                                                                        </div>
                                                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'border-[var(--color-primary)]' : 'border-[var(--border-strong)]'
                                                                            }`}>
                                                                            {isSelected && <div className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />}
                                                                        </div>
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>

                                                        <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
                                                            <button
                                                                type="button"
                                                                onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
                                                                disabled={currentQIndex === 0}
                                                                className="px-4 py-2 rounded-xl text-xs font-bold border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                                                            >
                                                                ← Previous
                                                            </button>

                                                            <div className="flex items-center gap-2">
                                                                {currentQIndex < totalQuestions - 1 ? (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => setCurrentQIndex(prev => prev + 1)}
                                                                        className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-all cursor-pointer shadow-xs border-0"
                                                                    >
                                                                        Next Question →
                                                                    </button>
                                                                ) : (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => setShowSubmitConfirmModal(true)}
                                                                        className="px-6 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all cursor-pointer shadow-xs border-0"
                                                                    >
                                                                        Finish &amp; Submit Exam
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {showSubmitConfirmModal && (
                                            <div className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                                                <div className="bg-[var(--bg-elevated)] rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-[var(--border-subtle)] animate-fadeInUp">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--color-primary)] shrink-0">
                                                            <Award className="w-5 h-5" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-base font-bold text-[var(--text-heading)] m-0">Submit Quiz?</h3>
                                                            <p className="text-xs text-[var(--text-muted)] m-0">Please review your answers before submitting.</p>
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-3 gap-2 bg-[var(--bg-surface)] p-3 rounded-2xl border border-[var(--border-subtle)] text-center text-xs">
                                                        <div>
                                                            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block">Answered</span>
                                                            <span className="text-base font-extrabold text-[var(--color-primary)]">{answeredCount}</span>
                                                        </div>
                                                        <div>
                                                            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block">Pending</span>
                                                            <span className="text-base font-extrabold text-amber-600 dark:text-amber-400">{unansweredCount}</span>
                                                        </div>
                                                        <div>
                                                            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block">Marked</span>
                                                            <span className="text-base font-extrabold text-[var(--text-secondary)]">{markedCount}</span>
                                                        </div>
                                                    </div>

                                                    {unansweredCount > 0 && (
                                                        <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-500/12 p-3 rounded-xl border border-amber-500/30 flex items-center gap-2 m-0">
                                                            <AlertCircle className="w-4 h-4 shrink-0" />
                                                            <span>You have <strong>{unansweredCount} unanswered question(s)</strong>. Are you sure you want to submit?</span>
                                                        </p>
                                                    )}

                                                    <div className="flex items-center justify-end gap-2 pt-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowSubmitConfirmModal(false)}
                                                            disabled={submittingQuiz}
                                                            className="px-4 py-2 rounded-xl text-xs font-bold text-[var(--text-heading)] bg-[var(--bg-surface)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] transition-all cursor-pointer"
                                                        >
                                                            Back to Questions
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={handleSubmitQuiz}
                                                            disabled={submittingQuiz}
                                                            className="px-5 py-2 rounded-xl text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-all flex items-center gap-1.5 shadow-xs cursor-pointer border-0"
                                                        >
                                                            {submittingQuiz && <div className="hl-spinner w-3 h-3" />}
                                                            <span>Confirm &amp; Submit</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {showExitConfirmModal && (
                                            <div className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                                                <div className="bg-[var(--bg-elevated)] rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl border border-[var(--border-subtle)] animate-fadeInUp text-center">
                                                    <div className="w-12 h-12 rounded-2xl bg-amber-500/12 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-300 mx-auto">
                                                        <HelpCircle className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-base font-bold text-[var(--text-heading)] m-0">Exit Module Quiz?</h3>
                                                        <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed m-0">
                                                            You have unlimited attempts on course quizzes. You can come back and retry at any time! Unsubmitted progress for this session will be cleared.
                                                        </p>
                                                    </div>
                                                    <div className="flex gap-2 pt-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowExitConfirmModal(false)}
                                                            className="flex-1 py-2.5 rounded-xl text-xs font-bold text-[var(--text-heading)] bg-[var(--bg-surface)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] transition-all cursor-pointer"
                                                        >
                                                            Continue Quiz
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={handleExitQuiz}
                                                            className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-all cursor-pointer shadow-xs border-0"
                                                        >
                                                            Exit to Lessons
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })()}

                            {/* ── TAB 4: Company Questions / Assessments ─────────────────────── */}
                            {activeTab === 'assessment' && (() => {
                                const currentModIndex = activeModule?.orderIndex || (activeModuleIndex + 1) || 1;
                                const questionsData = getQuestionsForCourseAndModule({
                                    courseCode,
                                    courseTitle,
                                    courseCategory,
                                    moduleIndex: currentModIndex,
                                    lessonOrder
                                });

                                return (
                                    <CompanyQuestionsTab
                                        questionsData={questionsData}
                                        activeTopicTitle={cleanLessonTitle(lessonData?.title)}
                                        onOpenPlayground={(q) => {
                                            setActiveTab('code');
                                        }}
                                    />
                                );
                            })()}

                            {/* ── TAB 5: Code Ideas / Labs (Monaco Live Editor & Runner) ──────── */}
                            {activeTab === 'code' && (
                                <div className="space-y-4 animate-fadeInUp">
                                    <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] px-4 py-3 shadow-[var(--shadow-card)]">
                                        <div className="flex items-center gap-2">
                                            <Terminal className="w-4 h-4 text-[var(--color-primary)]" />
                                            <span className="font-heading text-xs font-bold text-[var(--text-heading)] uppercase tracking-wider">Interactive Playground</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <select
                                                value={playgroundLang || courseDefaultLang}
                                                onChange={(e) => {
                                                    const nextLang = e.target.value;
                                                    setPlaygroundLang(nextLang);
                                                    setPlaygroundCode(getStarterCode(nextLang, cleanLessonTitle(lessonData?.title)));
                                                }}
                                                className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-heading)] focus:outline-none focus:border-[var(--color-primary)] cursor-pointer"
                                            >
                                                {LANGUAGE_OPTIONS.map((opt) => (
                                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                                ))}
                                            </select>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    downloadTextFile(getDefaultFileName(playgroundLang || courseDefaultLang, 'playground'), playgroundCode);
                                                }}
                                                disabled={!playgroundCode}
                                                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] transition-all cursor-pointer disabled:opacity-50"
                                                title="Download source code file"
                                            >
                                                <Download className="w-3.5 h-3.5" />
                                                <span>Download Code</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleRunPlaygroundCode('')}
                                                disabled={executingCode}
                                                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-all shadow-xs cursor-pointer border-0 disabled:opacity-60"
                                            >
                                                <Play className="w-3.5 h-3.5 fill-current" />
                                                <span>{executingCode ? 'Running...' : 'Run Code'}</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
                                        <div className="h-[520px] rounded-2xl overflow-hidden border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
                                            <CodeEditor
                                                code={playgroundCode}
                                                setCode={setPlaygroundCode}
                                                language={playgroundLang || courseDefaultLang}
                                            />
                                        </div>

                                        <InteractiveTerminal
                                            ref={playgroundTerminalRef}
                                            title={`Interactive Terminal (${courseLangLabel})`}
                                            onStateChange={setPlaygroundExecState}
                                            onRunClick={(stdinText) => handleRunPlaygroundCode(stdinText)}
                                            minHeight="520px"
                                            maxHeight="420px"
                                            className="h-[520px]"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* ── TAB 6: Course Completion Certificate ──────────────────────── */}
                            {activeTab === 'certificate' && (
                                <div className="space-y-4 animate-fadeInUp max-w-4xl mx-auto">
                                    <div className="flex items-center justify-between gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab('content')}
                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[var(--text-heading)] bg-[var(--bg-surface)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] shadow-2xs cursor-pointer"
                                        >
                                            <span>← Back to Lessons</span>
                                        </button>
                                        {isCourseCertificateUnlocked && (
                                            <button
                                                type="button"
                                                onClick={() => window.print()}
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] shadow-xs cursor-pointer border-0"
                                            >
                                                <Printer className="w-3.5 h-3.5" />
                                                <span>Print / Save Certificate</span>
                                            </button>
                                        )}
                                    </div>

                                    {!isCourseCertificateUnlocked ? (
                                        <div className="bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] p-5 sm:p-10 text-center space-y-4 shadow-[var(--shadow-card)]">
                                            <div className="w-16 h-16 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)] flex items-center justify-center mx-auto">
                                                <Lock className="w-7 h-7" />
                                            </div>
                                            <div className="space-y-2 max-w-lg mx-auto">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/12 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                                                    Certificate Locked
                                                </span>
                                                <h2 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight">
                                                    Complete Every Module to Unlock
                                                </h2>
                                                <p className="text-sm text-[var(--text-body)] leading-relaxed">
                                                    Your official certificate for <strong className="text-[var(--text-heading)]">{curriculum?.title}</strong> will unlock automatically once every module reaches 100% completion.
                                                </p>
                                            </div>

                                            <div className="max-w-md mx-auto space-y-2">
                                                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-heading)]">
                                                    <span>Modules Completed</span>
                                                    <span>{completedModulesCount} / {totalModulesCount} ({totalModulesCount > 0 ? Math.round((completedModulesCount / totalModulesCount) * 100) : 0}%)</span>
                                                </div>
                                                <div className="w-full h-2.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden border border-[var(--border-subtle)]">
                                                    <div
                                                        className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-500"
                                                        style={{ width: `${totalModulesCount > 0 ? Math.round((completedModulesCount / totalModulesCount) * 100) : 0}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="max-w-lg mx-auto text-left bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-subtle)] p-4 space-y-2">
                                                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                                    Module Completion Checklist
                                                </div>
                                                <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                                                    {(curriculum?.modules || []).map((m, idx) => {
                                                        const status = getModuleLessonStatus(m);
                                                        return (
                                                            <div key={m._id} className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs">
                                                                <span className="font-semibold text-[var(--text-heading)] truncate">
                                                                    Module {m.orderIndex || idx + 1}: {m.title}
                                                                </span>
                                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${status.isCompleted
                                                                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                                                                    : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                                                                    }`}>
                                                                    {status.isCompleted ? '100% Done' : `${status.progressPercent}%`}
                                                                </span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div
                                            id="course-certificate-printable"
                                            className="relative bg-white rounded-3xl border-2 border-[#324E66] p-5 sm:p-12 shadow-xl overflow-hidden text-[#111B24]"
                                        >
                                            <div className="absolute inset-3 rounded-2xl border border-[#9DB6C9]/60 pointer-events-none" />
                                            <div className="relative z-10 text-center space-y-4">
                                                <div className="flex items-center justify-between flex-wrap gap-4 border-b border-[#E8EFF4] pb-5">
                                                    <div className="flex items-center gap-3">
                                                        <img src={companyLogo} alt="HiGen Labs" className="h-9 w-auto object-contain" />
                                                        <div className="text-left">
                                                            <div className="text-xs font-extrabold uppercase tracking-widest text-[#324E66]">HiGen Labs</div>
                                                            {(user?.institutionId?.name || user?.orgId?.name) && (
                                                                <div className="text-[11px] font-medium text-[#5F7B94]">
                                                                    {user?.institutionId?.name || user?.orgId?.name}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold uppercase tracking-wider">
                                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                                        Verified Completion
                                                    </span>
                                                </div>

                                                <div className="space-y-2 pt-2">
                                                    <div className="w-14 h-14 rounded-2xl bg-[#E8EFF4] border border-[#9DB6C9] text-[#324E66] flex items-center justify-center mx-auto">
                                                        <Award className="w-7 h-7" />
                                                    </div>
                                                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#5F7B94]">
                                                        Certificate of Completion
                                                    </p>
                                                    <p className="text-sm text-[#5F7B94] font-medium">
                                                        This is to certify that
                                                    </p>
                                                    <h2 className="text-3xl sm:text-4xl font-black text-[#324E66] tracking-tight">
                                                        {user?.name || 'Student'}
                                                    </h2>
                                                    <p className="text-sm text-[#263B4D] max-w-xl mx-auto leading-relaxed pt-1">
                                                        has successfully completed 100% of all {totalModulesCount} modules and curriculum requirements in
                                                    </p>
                                                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#324E66] pt-1">
                                                        {curriculum?.title}
                                                    </h3>
                                                    {curriculum?.code && (
                                                        <p className="text-xs font-mono font-bold text-[#5F7B94] uppercase tracking-wider">
                                                            Course Code: {curriculum.code}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E8EFF4] text-left">
                                                    <div className="p-3.5 rounded-xl bg-[#F7F4F3] border border-[#E8EFF4]">
                                                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#5F7B94]">Completion Status</div>
                                                        <div className="text-sm font-extrabold text-emerald-700 mt-0.5">100% ({totalModulesCount}/{totalModulesCount} Modules)</div>
                                                    </div>
                                                    <div className="p-3.5 rounded-xl bg-[#F7F4F3] border border-[#E8EFF4]">
                                                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#5F7B94]">Issued On</div>
                                                        <div className="text-sm font-extrabold text-[#324E66] mt-0.5">
                                                            {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                                        </div>
                                                    </div>
                                                    <div className="p-3.5 rounded-xl bg-[#F7F4F3] border border-[#E8EFF4]">
                                                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#5F7B94]">Certificate ID</div>
                                                        <div className="text-xs font-mono font-bold text-[#324E66] mt-1">
                                                            HIGEN-{(curriculum?.code || 'COURSE').replace(/[^A-Z0-9]/gi, '').toUpperCase()}-{(user?._id || 'STUDENT').toString().slice(-6).toUpperCase()}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                        </div>
                    )}
                </main>
            </div>

            {/* ── Real-time Topic Completion Toast ────────────────────── */}
            {completionToast && (
                <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#1B2A36] text-[#F7F4F3] shadow-xl border border-[#9DB6C9]/30 animate-fadeIn">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                        <p className="font-bold text-[#F7F4F3] leading-tight m-0">Topic Completed</p>
                        <p className="text-[11px] text-[#9DB6C9] mt-0.5 max-w-[240px] truncate m-0">{completionToast.title}</p>
                    </div>
                </div>
            )}
            {/* Hidden SVG Unsharp-Mask Filter for Razor-Sharp Diagram Text */}
            <svg width="0" height="0" className="hidden" aria-hidden="true">
                <defs>
                    <filter id="diagram-sharpen">
                        <feConvolveMatrix
                            order="3"
                            kernelMatrix="0 -0.15 0 -0.15 1.6 -0.15 0 -0.15 0"
                            preserveAlpha="true"
                        />
                    </filter>
                </defs>
            </svg>

            {/* ── Focused Image Lightbox ──────────────────────────────── */}
            {focusedImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-5 animate-fadeIn"
                    onClick={() => setFocusedImage(null)}
                >
                    <div
                        className="relative max-w-[1060px] w-full max-h-[92vh] flex flex-col items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setFocusedImage(null)}
                            className="absolute -top-3 -right-2 sm:top-2 sm:right-2 z-10 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-heading)] hover:bg-[var(--bg-surface)] text-xs font-bold shadow-lg border border-[var(--border-subtle)] cursor-pointer"
                            aria-label="Close image preview"
                        >
                            Close ✕
                        </button>
                        <img
                            src={focusedImage.src}
                            alt={focusedImage.alt}
                            decoding="sync"
                            style={{ filter: 'url(#diagram-sharpen) contrast(1.03)' }}
                            className="max-w-[min(92vw,1024px)] max-h-[85vh] w-auto h-auto object-contain rounded-xl bg-white p-2 sm:p-3 shadow-2xl border border-[var(--border-subtle)]"
                        />
                        {focusedImage.alt && (
                            <p className="mt-3 text-xs sm:text-sm font-medium text-white/90 text-center">
                                {focusedImage.alt}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseLearningView;

