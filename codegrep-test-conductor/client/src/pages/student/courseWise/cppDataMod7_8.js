// Deep & Comprehensive C++ Curriculum Data — Modules 7 & 8 (5 Lessons)
// Thorough, beginner-friendly textbook explanations with diagrams, dry-run traces, tables, and examples

export const cppDataMod7_8 = {
  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 8: OPERATOR OVERLOADING (6-1 to 6-2)
  // ═════════════════════════════════════════════════════════════════════════
  "6-1": {
    content: `### 8.1 Overloading Unary and Binary Operators

#### What Is Operator Overloading and Why Does It Matter?
In C++, operators like \`+\`, \`-\`, \`==\`, and \`++\` work out of the box for built-in types such as \`int\` and \`double\`. **Operator overloading** lets you define what those same operators do when applied to your own user-defined classes (such as \`Complex\`, \`Vector2D\`, or \`Matrix\`).

Instead of writing awkward method calls like \`c3 = c1.add(c2);\`, you can write natural mathematical expressions like \`c3 = c1 + c2;\`. Under the hood, the C++ compiler simply translates an operator expression into a regular function call whose name starts with \`operator\` followed by the symbol (for example, \`operator+\` or \`operator-\`).

\`\`\`text
Expression you write        What the C++ compiler calls
-----------------------     -----------------------------------------
-n                          n.operator-()           (member unary)
a + b                       a.operator+(b)          (member binary)
a + b                       operator+(a, b)         (non-member binary)
v[2]                        v.operator[](2)         (member subscript)
\`\`\`

Important rule: Operator overloading **never** changes an operator's:
- **Precedence** (\`*\` still binds tighter than \`+\`)
- **Associativity** (\`a + b + c\` still groups left-to-right)
- **Arity** (number of operands: unary \`-\` always takes 1 operand, binary \`+\` always takes 2)

#### Overloading Unary Operators

![How C++ Translates Unary and Binary Operators Into Function Calls](/images/cpp/mod8-unary-binary-operators.jpg)
A **unary operator** acts on a single operand (like \`-n\`, \`++c\`, or \`c++\`). When implemented as a member function, the single operand is the object itself (\`*this\`), so the parameter list is empty (except for postfix \`++\`/\`--\`).

Example: unary minus (\`-\`) on a \`Number\` class:

\`\`\`cpp
#include <iostream>

class Number {
public:
    int value{};

    Number(int v) : value(v) {}

    // Unary minus: takes 0 parameters as a member function
    Number operator-() const {
        return Number(-value);
    }
};

int main() {
    Number n(10);
    Number result = -n;           // Calls n.operator-()
    std::cout << result.value;    // -10
}
\`\`\`

Notice \`const\` at the end of \`operator-()\`: negating \`n\` creates a new \`Number(-10)\` without modifying \`n\` itself.

#### Prefix vs. Postfix Increment (\`++c\` vs. \`c++\`)
Both prefix \`++c\` and postfix \`c++\` use the same symbol \`++\`. To tell them apart, C++ uses a special convention:
- **Prefix \`++c\`**: \`Complex& operator++()\` takes **no parameters**, increments \`*this\`, and returns \`*this\` by reference (fast, no copy).
- **Postfix \`c++\`**: \`Complex operator++(int)\` takes a **dummy \`int\` parameter** (never named or used), saves a copy of the old value, increments \`*this\`, and returns the old copy by value.

| Feature | Prefix (\`++c\`) | Postfix (\`c++\`) |
|---|---|---|
| Signature (member) | \`T& operator++()\` | \`T operator++(int)\` |
| Return type | Reference (\`T&\`) | Value (\`T\`) - old state |
| Extra copy created? | No | Yes (temporary copy) |
| Chaining \`(++c).print()\` | Modifies and uses new value | Uses old value |

#### Overloading Binary Operators
A **binary operator** acts on two operands (\`left @ right\`). When implemented as a member function:
- The **left operand** is \`*this\` (the object on which the method is called).
- The **right operand** is passed as the **single parameter** (usually \`const ClassName& other\`).

Example: adding two complex numbers:

\`\`\`cpp
#include <iostream>

class Complex {
public:
    double real{}, imag{};

    Complex(double r, double i) : real(r), imag(i) {}

    Complex operator+(const Complex& other) const {
        return Complex(real + other.real, imag + other.imag);
    }
};

int main() {
    Complex a(2, 3), b(4, 5);
    Complex c = a + b; // Translated to: a.operator+(b)
    std::cout << c.real << " + " << c.imag << "i\\n";
}
\`\`\`

A common best practice is to implement \`+=\` first (which mutates \`*this\` and returns \`Complex&\`), and then implement \`+\` in terms of \`+=\`:

\`\`\`cpp
Complex& operator+=(const Complex& other) {
    real += other.real;
    imag += other.imag;
    return *this;
}

Complex operator+(const Complex& other) const {
    Complex result = *this; // Make a copy
    result += other;        // Reuse += logic
    return result;
}
\`\`\`

This avoids duplicating addition logic and guarantees \`a + b\` and \`a += b\` stay consistent.

#### Must-Be-Member vs. Non-Overloadable Operators
C++ enforces strict rules on which operators can be overloaded and how:

| Category | Operators | Rule |
|---|---|---|
| **Must be member functions** | \`=\`, \`[]\`, \`()\`, \`->\` | Cannot be overloaded as non-member / friend functions |
| **Non-overloadable** | \`::\`, \`.\`, \`.*\`, \`?:\`, \`sizeof\`, \`typeid\` | Cannot be overloaded at all |
| **Avoid overloading** | \`&&\`, \`||\`, \`,\` (comma) | Overloading \`&&\`/\`||\` disables short-circuit evaluation |

For example, the subscript operator \`[]\` must be a member function and usually comes in two overloads:
- \`int& operator[](int index)\` -> allows both reading and writing (\`v[2] = 99;\`).
- \`const int& operator[](int index) const\` -> allows reading on \`const\` objects.

#### Guidelines for Clean Operator Overloading
- **Preserve expected meaning:** \`+\` should add or concatenate, never delete or print.
- **Keep overloaded operations unsurprising:** \`==\` should compare values without mutating either operand.
- **Use \`const\` properly:** Mark non-mutating operators (\`+\`, \`==\`, unary \`-\`) as \`const\` member functions so they work on \`const\` objects and temporaries.
- **Return by value for new results, by reference for mutating assignment:** Return \`T\` from \`+\` and \`T&\` from \`+=\` or \`=\`.

#### Common Beginner Mistakes and Pitfalls
1. **Forgetting \`const\` on binary \`+\` or \`==\`:** If you write \`Complex operator+(Complex& other)\` without \`const\`, expressions like \`(a + b) + c\` fail to compile because a temporary \`(a + b)\` cannot bind to a non-const reference.
2. **Forgetting the dummy \`int\` on postfix \`++\`:** Without \`(int)\`, the compiler treats it as prefix \`++\` or reports a duplicate function error.
3. **Returning a reference to a local variable from \`+\`:** Writing \`Complex& operator+(...)\` and returning a local \`Complex result\` causes undefined behavior (dangling reference).
4. **Overloading \`&&\` or \`||\`:** Built-in \`&&\` and \`||\` short-circuit (the right side is not evaluated if the left side decides the result). Overloaded \`operator&&\` is a normal function call, so **both** sides are always evaluated!

#### Key Points to Remember
- Operator overloading gives user-defined types intuitive syntax without changing precedence, associativity, or operand count.
- Member unary operators take 0 parameters (except postfix \`++\`/\`--\`, which take a dummy \`int\`); member binary operators take 1 parameter (\`const T&\`).
- Operators \`=\`, \`[]\`, \`()\`, and \`->\` must be member functions; \`::\`, \`.\`, \`.*\`, \`?:\`, and \`sizeof\` cannot be overloaded.
- Implement \`+\` in terms of \`+=\` to avoid code duplication.

#### Practice Exercises
1. Create a \`Time\` class (\`hours\`, \`minutes\`) and overload unary \`-\` or prefix/postfix \`++\` to advance time by 1 minute (wrapping 60 minutes into 1 hour).
2. Overload \`+=\`, \`+\`, and \`==\` for a \`Fraction\` class (\`numerator\`, \`denominator\`).
3. Add both non-const and \`const\` versions of \`operator[]\` to a \`MatrixRow\` class with bounds checking.
4. Explain why \`operator+\` should be marked \`const\` and return by value, whereas \`operator+=\` should not be \`const\` and should return \`*this\` by reference.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Overloading Binary +, +=, == and Prefix/Postfix ++',
        code: `#include <iostream>

class Complex {
public:
    double real, imag;
    Complex(double r = 0, double i = 0) : real(r), imag(i) {}

    // Compound assignment (+=): mutates *this and returns reference
    Complex& operator+=(const Complex& other) {
        real += other.real;
        imag += other.imag;
        return *this;
    }

    // Binary + implemented cleanly in terms of += (const, returns new value)
    Complex operator+(const Complex& other) const {
        Complex result = *this;
        result += other;
        return result;
    }

    // Equality ==
    bool operator==(const Complex& other) const {
        return real == other.real && imag == other.imag;
    }

    // Prefix ++c (faster, returns reference)
    Complex& operator++() {
        ++real; ++imag;
        return *this;
    }

    // Postfix c++ (dummy int, returns old copy)
    Complex operator++(int) {
        Complex temp = *this;
        real++; imag++;
        return temp;
    }

    void print() const {
        std::cout << real << " + " << imag << "i\\n";
    }
};

int main() {
    Complex c1(3.0, 4.0), c2(1.5, 2.5);
    Complex c3 = c1 + c2; // Calls c1.operator+(c2)
    c3.print();           // 4.5 + 6.5i

    Complex old = c3++;   // Postfix: old is 4.5 + 6.5i, c3 becomes 5.5 + 7.5i
    old.print();
    (++c3).print();       // Prefix: c3 becomes 6.5 + 8.5i
    return 0;
}`,
        output: `4.5 + 6.5i
4.5 + 6.5i
6.5 + 8.5i`
      },
      {
        language: 'cpp',
        title: '2. Must-Be-Member Subscript Operator [] with Bounds Check',
        code: `#include <iostream>
#include <stdexcept>

class SafeVector {
private:
    int arr[5] = {10, 20, 30, 40, 50};
public:
    // Non-const [] allows reading AND writing: v[2] = 99;
    int& operator[](int index) {
        if (index < 0 || index >= 5) throw std::out_of_range("Index out of bounds");
        return arr[index];
    }

    // Const [] for read-only const objects
    const int& operator[](int index) const {
        if (index < 0 || index >= 5) throw std::out_of_range("Index out of bounds");
        return arr[index];
    }
};

int main() {
    SafeVector v;
    v[2] = 99;
    std::cout << "v[2] = " << v[2] << "\\n";
    return 0;
}`,
        output: `v[2] = 99`
      }
    ],
    aiSummary: {
      summary: "Operator overloading lets user-defined classes support intuitive operators (+, +=, ==, ++, []) via operator@ methods without altering precedence or operand count.",
      keyConcepts: ["operator@ Translation", "Prefix vs Postfix (Dummy int)", "Binary const Member Operators", "Must-Be-Member (=, [], (), ->)", "Non-Overloadable Operators (::, ., ?:)"],
      revisionNotes: "Postfix ++ uses a dummy int parameter: operator++(int). Never overload && or ||; keep =, [], (), -> as member functions."
    }
  },

  "6-2": {
    content: `### 8.2 Overloading Using Friend Function

#### What Is Friend Operator Overloading and Why Does It Matter?
When you overload an operator as a **member function**, the left operand *must* be an object of your class (\`left.operator@(right)\`). That creates two major limitations:
1. You cannot overload \`std::cout << obj\` as a member of your class, because the left operand is \`std::cout\` (type \`std::ostream\`), which belongs to the C++ standard library and cannot be edited!
2. You cannot write \`5.0 + c\` if \`operator+\` is a member of \`Complex\`, because \`5.0\` is a \`double\` and has no \`.operator+(c)\` method.

The solution is a **non-member operator function**, declared as a \`friend\` inside the class whenever it needs direct access to \`private\` data members.

\`\`\`cpp
#include <iostream>

class Complex {
private:
    double real{}, imag{};

public:
    Complex(double r, double i) : real(r), imag(i) {}

    // Friend declaration grants access to private members real and imag
    friend Complex operator+(const Complex& a, const Complex& b);

    void display() const {
        std::cout << real << " + " << imag << "i\\n";
    }
};

// Defined outside the class (no Complex:: prefix!)
Complex operator+(const Complex& a, const Complex& b) {
    return Complex(a.real + b.real, a.imag + b.imag);
}

int main() {
    Complex a(2, 3), b(1, 4);
    Complex c = a + b; // Calls operator+(a, b)
    c.display();
}
\`\`\`

#### Symmetric Conversions: Why \`5.0 + c\` Needs a Non-Member Operator

![Friend Operator Overloading & Stream Chaining Flow Diagram](/images/cpp/mod8-friend-operators.jpg)
Suppose \`Complex\` has a non-explicit constructor \`Complex(double r = 0, double i = 0)\`, which lets C++ implicitly convert a \`double\` into a \`Complex\`:

\`\`\`text
With MEMBER operator+:
  c + 5.0  ->  c.operator+(Complex(5.0))   -> WORKS! (left operand is Complex)
  5.0 + c  ->  (5.0).operator+(c)          -> COMPILE ERROR! (double has no member operator+)

With NON-MEMBER (friend) operator+:
  c + 5.0  ->  operator+(c, Complex(5.0))  -> WORKS!
  5.0 + c  ->  operator+(Complex(5.0), c)  -> WORKS! (both parameters allow conversion)
\`\`\`

Because both \`a\` and \`b\` are regular function parameters in \`operator+(const Complex& a, const Complex& b)\`, the compiler can implicitly convert **either** the left or the right operand.

#### Overloading Stream Insertion (\`<<\`) and Extraction (\`>>\`)
Stream operators are the classic use case for \`friend\` functions:

\`\`\`cpp
#include <iostream>

class Point {
private:
    int x{}, y{};
public:
    Point(int x = 0, int y = 0) : x(x), y(y) {}

    friend std::ostream& operator<<(std::ostream& out, const Point& p) {
        return out << "(" << p.x << ", " << p.y << ")";
    }

    friend std::istream& operator>>(std::istream& in, Point& p) {
        return in >> p.x >> p.y;
    }
};
\`\`\`

Why do they return \`std::ostream&\` and \`std::istream&\`? **For chaining!**
When you write \`std::cout << p1 << " and " << p2;\`, C++ groups it left-to-right:

\`\`\`text
((std::cout << p1) << " and ") << p2
      |
      +--> returns std::ostream& (std::cout), which becomes the left operand for the next <<
\`\`\`

Notice also:
- \`operator<<\` takes \`const Point& p\` because printing does not modify \`p\`.
- \`operator>>\` takes a **non-const** \`Point& p\` because reading from input *must* modify \`p\`.

#### Member vs. Non-Member (Friend) Operator Comparison

| Feature | Member Overload | Non-Member (Friend) Overload |
|---|---|---|
| Left operand | Must be \`*this\` (your class) | Can be any type (\`std::ostream\`, \`double\`, or your class) |
| Unary parameter count | 0 parameters (\`T operator-() const\`) | 1 parameter (\`friend T operator-(const T& a)\`) |
| Binary parameter count | 1 parameter (\`T operator+(const T& b) const\`) | 2 parameters (\`friend T operator+(const T& a, const T& b)\`) |
| Private member access | Direct | Needs \`friend\` declaration (or public getters) |
| Symmetric conversions | Right operand only | Both left and right operands |
| Best used for | \`=\`, \`[]\`, \`()\`, \`->\`, \`+=\`, \`++\` | \`<<\`, \`>>\`, symmetric \`+\`, \`-\`, \`==\` |

Friendship should be granted sparingly - only to operations that genuinely need private access. If public getters already exist, a plain non-member (non-friend) function is even better for encapsulation.

#### Common Beginner Mistakes and Pitfalls
1. **Returning \`void\` from \`operator<<\`:** If \`operator<<\` returns \`void\`, \`std::cout << p << "\\n";\` fails to compile because you cannot apply \`<<\` to \`void\`. Always return \`out\` by reference.
2. **Making \`operator>>\` parameter \`const\`:** \`friend std::istream& operator>>(std::istream& in, const Point& p)\` will fail when trying to write into \`p.x\`. Input extraction must take a non-const reference.
3. **Writing \`ClassName::operator+\` on a friend definition:** A \`friend\` function is *not* a member of the class! Defining it as \`Complex Complex::operator+(const Complex& a, const Complex& b)\` is a compile error.
4. **Making \`<<\` a member function:** If you put \`operator<<(std::ostream& out)\` inside \`Point\`, you would be forced to write \`p << std::cout;\` (backwards!), which confuses everyone.

#### Key Points to Remember
- Use \`friend\` non-member operators when the left operand is not your class (\`std::ostream\`, \`std::istream\`) or when you want symmetric conversions (\`5.0 + obj\`).
- Always return \`std::ostream&\` from \`<<\` and \`std::istream&\` from \`>>\` to support chaining.
- A friend unary operator takes **1 parameter**; a friend binary operator takes **2 parameters**.
- A friend function is declared inside the class with \`friend\`, but defined outside without \`ClassName::\`.

#### Practice Exercises
1. Overload \`+\` as a \`friend\` function to add two \`Distance\` objects (feet and inches, normalizing 12 inches = 1 foot).
2. Overload unary \`-\` as a \`friend\` function for a 2D \`Point\` class.
3. Overload \`==\` as a \`friend\` function to compare two \`Point\` objects, and test \`<<\` and \`>>\` chaining with \`std::cin\` / \`std::cout\`.
4. Explain why \`5.0 + complexObj\` works with a \`friend\` \`operator+\` but fails with a member \`operator+\`.

#### Module 8: Quick Revision
- Operator overloading customizes operators (\`+\`, \`-\`, \`==\`, \`++\`, \`<<\`, \`[]\`) for user-defined types without changing precedence, associativity, or arity.
- Member unary = 0 params (postfix \`++\`/\`--\` uses dummy \`int\`); member binary = 1 param.
- Friend unary = 1 param; friend binary = 2 params.
- \`=\`, \`[]\`, \`()\`, and \`->\` **must** be member functions; \`<<\` and \`>>\` **must** be non-member functions (usually \`friend\`).
- \`::\`, \`.\`, \`.*\`, \`?:\`, and \`sizeof\` cannot be overloaded.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Overloading << and >> with Stream Chaining & String Streams',
        code: `#include <iostream>
#include <sstream>

class Vector2D {
private:
    int x, y;
public:
    Vector2D(int x = 0, int y = 0) : x(x), y(y) {}

    // Friend unary minus (takes 1 argument)
    friend Vector2D operator-(const Vector2D& v) {
        return Vector2D(-v.x, -v.y);
    }

    // Stream insertion (const reference, returns ostream& for chaining)
    friend std::ostream& operator<<(std::ostream& out, const Vector2D& v) {
        return out << "(" << v.x << ", " << v.y << ")";
    }

    // Stream extraction (NON-const reference, returns istream& for chaining)
    friend std::istream& operator>>(std::istream& in, Vector2D& v) {
        return in >> v.x >> v.y;
    }
};

int main() {
    Vector2D v1(10, 20), v2;
    std::istringstream input("5 15");
    input >> v2; // Works with any std::istream!

    std::cout << "v1 = " << v1 << " | v2 = " << v2 << " | -v1 = " << (-v1) << "\\n";
    return 0;
}`,
        output: `v1 = (10, 20) | v2 = (5, 15) | -v1 = (-10, -20)`
      },
      {
        language: 'cpp',
        title: '2. Symmetric Binary Operator: Both (c + 5.0) and (5.0 + c) Work!',
        code: `#include <iostream>

class Complex {
private:
    double real, imag;
public:
    // Implicit conversion from double -> Complex(d, 0)
    Complex(double r = 0, double i = 0) : real(r), imag(i) {}

    // Non-member friend allows implicit conversion on BOTH left and right!
    friend Complex operator+(const Complex& a, const Complex& b) {
        return Complex(a.real + b.real, a.imag + b.imag);
    }

    friend std::ostream& operator<<(std::ostream& out, const Complex& c) {
        return out << c.real << " + " << c.imag << "i";
    }
};

int main() {
    Complex c(3.0, 4.0);
    std::cout << "c + 5.0 = " << (c + 5.0) << "\\n"; // 8 + 4i
    std::cout << "5.0 + c = " << (5.0 + c) << "\\n"; // 8 + 4i (impossible with member +!)
    return 0;
}`,
        output: `c + 5.0 = 8 + 4i
5.0 + c = 8 + 4i`
      }
    ],
    aiSummary: {
      summary: "Overloading <<, >>, and symmetric binary operators requires friend non-member functions so the left operand can be std::ostream, std::istream, or a primitive type.",
      keyConcepts: ["Why << Must Be Non-Member Friend", "Returning std::ostream& for Chaining", "Non-Const Reference for >>", "Symmetric Conversions (5.0 + obj)", "Member vs Friend Parameter Counts"],
      revisionNotes: "Return std::ostream& / std::istream& (never void or by value) for chaining; friend unary takes 1 param, friend binary takes 2."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 9: INHERITANCE & RUNTIME POLYMORPHISM (7-1 to 7-3)
  // ═════════════════════════════════════════════════════════════════════════
  "7-1": {
    content: `### 9.1 Types of Inheritance

#### What Is Inheritance and Why Does It Matter?
**Inheritance** is an object-oriented mechanism that lets a new class (the **derived** or **child** class) reuse, extend, and specialize the properties and behaviors of an existing class (the **base** or **parent** class).

Instead of copying and pasting common code (like \`brand\`, \`speed\`, and \`start()\`) into \`Car\`, \`Bike\`, and \`Truck\`, you place the shared code once in \`Vehicle\` and let each specialized class inherit from it. Public inheritance models an **"is-a"** relationship: a \`Car\` *is a* \`Vehicle\`.

\`\`\`cpp
class Vehicle {
public:
    void start() {}
};

class Car : public Vehicle {
public:
    void openBoot() {}
};
\`\`\`

(Contrast this with **composition**, which models a **"has-a"** relationship - for example, a \`Car\` *has an* \`Engine\` member variable rather than inheriting from \`Engine\`.)

#### The 5 Structural Forms of Inheritance

![The 5 Types of C++ Inheritance and Access Specifier Modes](/images/cpp/mod9-types-of-inheritance.jpg)
C++ supports five inheritance patterns depending on how classes are connected:

\`\`\`text
1. Single           2. Multiple          3. Multilevel
   Base              BaseA    BaseB         GrandParent
    |                  \\      /                  |
  Derived               Derived               Parent
                                                 |
                                               Child

4. Hierarchical                5. Hybrid (e.g., Hierarchical + Multiple)
       Base                                 A
      /    \\                              /   \\
  Child1  Child2                         B     C
                                          \\   /
                                            D
\`\`\`

1. **Single inheritance:** One derived class inherits from one base class (\`Car : public Vehicle\`).
2. **Multiple inheritance:** One derived class inherits from two or more base classes (\`Smartphone : public Phone, public Camera\`).
3. **Multilevel inheritance:** A class derives from another derived class, forming a chain (\`ElectricCar -> Car -> Vehicle\`).
4. **Hierarchical inheritance:** Multiple derived classes share a single base class (\`Circle\`, \`Rectangle\`, and \`Triangle\` all inherit from \`Shape\`).
5. **Hybrid inheritance:** A combination of two or more patterns above (such as hierarchical + multiple, which leads to the diamond structure covered in Lesson 9.2).

#### Access Modes (\`public\`, \`protected\`, \`private\` Inheritance)
When declaring \`class Derived : <mode> Base\`, the inheritance mode controls how \`Base\`'s members appear inside \`Derived\` and to outside code:

| Base Member Access | \`public\` Inheritance | \`protected\` Inheritance | \`private\` Inheritance |
|---|---|---|---|
| \`public\` in Base | \`public\` in Derived | \`protected\` in Derived | \`private\` in Derived |
| \`protected\` in Base | \`protected\` in Derived | \`protected\` in Derived | \`private\` in Derived |
| \`private\` in Base | **Inaccessible** directly | **Inaccessible** directly | **Inaccessible** directly |

Key takeaways from this table:
- **\`public\` inheritance** preserves \`public\` and \`protected\` access as-is. This is what you want ~99% of the time for "is-a" relationships.
- **\`protected\` inheritance** downgrades \`public\` base members to \`protected\` in the derived class (outside code cannot call them).
- **\`private\` inheritance** downgrades both \`public\` and \`protected\` base members to \`private\` in the derived class (further subclasses cannot access them).
- **\`private\` members of \`Base\` are NEVER directly accessible** in \`Derived\`, regardless of the inheritance mode. \`Derived\` can only interact with them through \`Base\`'s \`public\` or \`protected\` methods.

#### Multiple Inheritance and Ambiguity
If a class inherits from two base classes that both define a member with the same name, calling that member directly is **ambiguous** and causes a compile error:

\`\`\`cpp
class Phone  { public: void info() const { /* ... */ } };
class Camera { public: void info() const { /* ... */ } };

class Smartphone : public Phone, public Camera {};

int main() {
    Smartphone sp;
    // sp.info();       // COMPILE ERROR: request for member 'info' is ambiguous
    sp.Phone::info();   // OK: explicitly qualified
    sp.Camera::info();  // OK: explicitly qualified
}
\`\`\`

You can resolve this either at the call site with \`BaseName::member\` qualification, or by overriding \`info()\` inside \`Smartphone\` to define unified behavior.

#### Common Beginner Mistakes and Pitfalls
1. **Forgetting \`public\` in \`class Car : Vehicle\`:** For \`class\`, the default inheritance mode is \`private\`! Writing \`class Car : Vehicle\` makes all inherited \`Vehicle\` methods \`private\`, so \`car.start()\` will fail to compile in \`main()\`. (For \`struct\`, the default is \`public\`.)
2. **Expecting \`Derived\` to access \`Base\`'s \`private\` variables:** Even with \`public\` inheritance, \`private\` members of \`Base\` remain hidden from \`Derived\`. Use \`protected\` if subclasses genuinely need direct access, or keep them \`private\` and expose \`protected\`/\`public\` getters.
3. **Using inheritance when composition fits better:** Don't make \`Stack\` inherit from \`std::vector\` just to reuse \`push_back\`; a \`Stack\` *has a* \`vector\` internally, it *is not* a \`vector\` (otherwise users could call \`stack.insert()\` in the middle!).

#### Key Points to Remember
- C++ supports 5 inheritance types: Single, Multiple, Multilevel, Hierarchical, and Hybrid.
- Always specify \`public\` inheritance (\`class Child : public Parent\`) for "is-a" relationships, because \`class\` defaults to \`private\` inheritance.
- \`private\` members of a base class are never directly accessible in derived classes.
- Resolve multiple-inheritance name collisions using scope resolution (\`BaseA::func()\`) or by overriding in the derived class.

#### Practice Exercises
1. Model a multilevel hierarchy: \`Person -> Student -> GraduateStudent\`, with \`protected\` name/age and a \`display()\` method at each level.
2. Create a hierarchical inheritance tree with base \`Employee\` and derived \`Developer\` and \`Manager\`.
3. Write a multiple-inheritance example (\`Printer\` and \`Scanner\` -> \`AllInOne\`) where both bases have a \`status()\` method, and resolve the ambiguity cleanly.
4. What happens if you write \`class Dog : Animal\` instead of \`class Dog : public Animal\`? Test it and explain why.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Single & Multilevel Inheritance with protected Members',
        code: `#include <iostream>
#include <string>

class Vehicle {
protected:
    std::string brand;
public:
    Vehicle(std::string b) : brand(b) {}
    void startEngine() const { std::cout << brand << ": Engine started!\\n"; }
};

class Car : public Vehicle {
public:
    Car(std::string b) : Vehicle(b) {}
    void drive() const { std::cout << brand << ": Driving on 4 wheels...\\n"; }
};

class ElectricCar : public Car {
public:
    ElectricCar(std::string b) : Car(b) {}
    void chargeBattery() const { std::cout << brand << ": Charging battery...\\n"; }
};

int main() {
    ElectricCar ev("Tesla");
    ev.startEngine();   // From Vehicle
    ev.drive();         // From Car
    ev.chargeBattery(); // Own method
    return 0;
}`,
        output: `Tesla: Engine started!
Tesla: Driving on 4 wheels...
Tesla: Charging battery...`
      },
      {
        language: 'cpp',
        title: '2. Multiple Inheritance & Resolving Method Ambiguity',
        code: `#include <iostream>

class Phone {
public:
    void info() const { std::cout << "Phone module ready\\n"; }
};

class Camera {
public:
    void info() const { std::cout << "Camera 48MP ready\\n"; }
};

class Smartphone : public Phone, public Camera {};

int main() {
    Smartphone sp;
    // sp.info();       // COMPILE ERROR: ambiguous!
    sp.Phone::info();   // Explicitly select Phone's info()
    sp.Camera::info();  // Explicitly select Camera's info()
    return 0;
}`,
        output: `Phone module ready
Camera 48MP ready`
      }
    ],
    aiSummary: {
      summary: "C++ supports Single, Multilevel, Multiple, Hierarchical, and Hybrid inheritance. Public inheritance preserves public/protected access and models an 'is-a' relationship.",
      keyConcepts: ["5 Inheritance Types", "public vs protected vs private Inheritance", "Multiple Inheritance Ambiguity (Base::func)", "Composition vs Inheritance"],
      revisionNotes: "Always write public inheritance (class Child : public Parent) and resolve multiple-inheritance name clashes with Parent::method()."
    }
  },

  "7-2": {
    content: `### 9.2 Virtual Base Classes and Abstract Base Classes

#### What Are Virtual Base and Abstract Base Classes?
These two features both use the \`virtual\` keyword, yet they solve **completely different problems**:
- **Virtual Base Class (\`virtual public Base\`):** Solves the **Diamond Inheritance Problem** by ensuring a shared grandparent class appears only **once** in memory.
- **Abstract Base Class (\`virtual void f() = 0;\`):** Defines a **mandatory interface/contract** that cannot be instantiated directly, forcing derived classes to implement specific behaviors.

#### The Diamond Inheritance Problem
Suppose \`Student\` and \`Employee\` both inherit from \`Person\`, and \`TeachingAssistant\` inherits from both \`Student\` and \`Employee\`:

\`\`\`text
        Person
       /      \\
   Student   Employee
       \\      /
   TeachingAssistant
\`\`\`

Without virtual inheritance, \`TeachingAssistant\` ends up containing **two separate \`Person\` subobjects** in memory - one via \`Student\` and one via \`Employee\`:

\`\`\`text
WITHOUT virtual inheritance:            WITH virtual inheritance:
TeachingAssistant                       TeachingAssistant
 +-- Student                             +-- Student  --+
 |    +-- Person (id #1)                 |              |
 +-- Employee                            +-- Employee --+--> ONE shared Person (id)
      +-- Person (id #2)
\`\`\`

Accessing \`ta.id\` without \`virtual\` causes a compile error (\`request for member 'id' is ambiguous\`), and you waste memory storing two copies of the same person's ID!

#### Solving the Diamond Problem with a Virtual Base Class

![Virtual Base Class Diamond Fix & Abstract Base Class Pure Virtual Diagram](/images/cpp/mod9-virtual-abstract-base.jpg)
Adding \`virtual\` on the intermediate inheritance links tells the compiler to share a single \`Person\` subobject:

\`\`\`cpp
class Person {
public:
    int id{};
    Person(int i = 0) : id(i) {}
};

class Student  : virtual public Person {};
class Employee : virtual public Person {};

class TeachingAssistant : public Student, public Employee {
public:
    // Crucial rule: the most-derived class initializes the virtual base!
    TeachingAssistant(int id) : Person(id) {}
};
\`\`\`

Important rule: With virtual inheritance, the **most-derived class** (\`TeachingAssistant\`) is responsible for initializing the virtual base (\`Person\`) directly in its initializer list. Intermediate classes' calls to \`Person(...)\` are skipped when constructing \`TeachingAssistant\`. Virtual inheritance adds slight pointer/offset overhead, so use it only when a diamond hierarchy genuinely needs a shared base.

#### Abstract Base Classes and Pure Virtual Functions
An **abstract base class** represents a general concept (like \`Shape\` or \`PaymentMethod\`) that is too incomplete to instantiate on its own. You make a class abstract by giving it at least one **pure virtual function**, written with \`= 0\`:

\`\`\`cpp
class Shape {
public:
    virtual double area() const = 0; // Pure virtual: no body required, must be overridden
    virtual ~Shape() = default;      // Virtual destructor for safe polymorphic deletion
};
\`\`\`

Key rules for abstract classes:
1. **Cannot instantiate:** \`Shape s;\` is a compile error.
2. **Pointers & references allowed:** \`Shape* ptr = new Circle(5.0);\` works and enables runtime polymorphism.
3. **Derived classes must implement all pure virtual functions** (using \`override\`) to become concrete. If a derived class leaves even one pure virtual function unimplemented, that derived class is **also abstract**.
4. **Always include a virtual destructor** (\`virtual ~Shape() = default;\`) so \`delete ptr;\` through a \`Shape*\` runs the derived class's destructor!

#### Concrete vs. Abstract Base Class Comparison

| Feature | Concrete Base Class | Abstract Base Class |
|---|---|---|
| Has \`= 0\` pure virtual function? | No | Yes (at least one) |
| Can create objects directly? | Yes (\`Base b;\`) | No (compile error) |
| Can declare pointers/references? | Yes (\`Base* p;\`) | Yes (\`Base* p;\`) |
| Derived class must override? | Optional | Mandatory (to be concrete) |

#### Common Beginner Mistakes and Pitfalls
1. **Putting \`virtual\` on the wrong class in a diamond:** \`virtual\` goes on the **intermediate** classes (\`class Student : virtual public Person\`), NOT on \`Person\` or \`TeachingAssistant\`.
2. **Forgetting to initialize the virtual base in the most-derived constructor:** If \`Person\` has no default constructor, \`TeachingAssistant\` will fail to compile unless it explicitly calls \`: Person(args)\`.
3. **Trying to instantiate an abstract class:** Writing \`Shape s;\` or returning \`Shape\` by value from a function fails to compile. Use \`Shape*\` or \`Shape&\` (or \`std::unique_ptr<Shape>\`).
4. **Omitting \`virtual ~Base()\`:** Deleting a \`Circle\` through a \`Shape*\` without a virtual destructor triggers **undefined behavior** and leaks \`Circle\`'s resources.

#### Key Points to Remember
- Virtual inheritance (\`virtual public Base\`) solves the Diamond Problem by merging duplicate base subobjects into one shared instance.
- The most-derived class initializes virtual base classes directly.
- A class with at least one pure virtual function (\`= 0\`) is an **abstract base class** and cannot be instantiated.
- Polymorphic base classes should always declare a \`public virtual\` destructor.

#### Practice Exercises
1. Build the diamond hierarchy \`Device -> Scanner, Printer -> Copier\` without \`virtual\`, observe the ambiguity error on \`copier.id\`, and fix it using \`virtual public Device\`.
2. Create an abstract class \`Employee\` with a pure virtual \`double calculatePay() const = 0;\` and a virtual destructor, then implement \`SalariedEmployee\` and \`HourlyEmployee\`.
3. Store pointers to different \`Shape\` subclasses in a \`std::vector<Shape*>\`, print each area in a loop, and delete them cleanly.
4. What happens if \`Derived\` inherits from an abstract class \`Base\` and forgets to override one of \`Base\`'s pure virtual functions?`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Solving the Diamond Problem with Virtual Base Classes',
        code: `#include <iostream>

class Device {
public:
    int id;
    Device(int i = 100) : id(i) {}
};

// Virtual inheritance on intermediate classes merges Device into ONE copy!
class Scanner : virtual public Device {};
class Printer : virtual public Device {};

class Copier : public Scanner, public Printer {
public:
    // Most-derived class initializes the virtual base directly!
    Copier(int id) : Device(id) {}
};

int main() {
    Copier c(777);
    std::cout << "Unambiguous shared Device ID: " << c.id << "\\n";
    return 0;
}`,
        output: `Unambiguous shared Device ID: 777`
      },
      {
        language: 'cpp',
        title: '2. Abstract Base Class (Pure Virtual Contract) & Polymorphism',
        code: `#include <iostream>

class Shape {
public:
    virtual double area() const = 0; // Pure virtual function
    virtual ~Shape() = default;
};

class Circle : public Shape {
private:
    double radius;
public:
    Circle(double r) : radius(r) {}
    double area() const override { return 3.14159 * radius * radius; }
};

class Rectangle : public Shape {
private:
    double w, h;
public:
    Rectangle(double w, double h) : w(w), h(h) {}
    double area() const override { return w * h; }
};

int main() {
    // Shape s; // COMPILE ERROR: cannot instantiate abstract class!
    Shape* shapes[2] = { new Circle(5.0), new Rectangle(4.0, 6.0) };
    for (Shape* s : shapes) {
        std::cout << "Area = " << s->area() << "\\n";
        delete s;
    }
    return 0;
}`,
        output: `Area = 78.5397
Area = 24`
      }
    ],
    aiSummary: {
      summary: "Virtual inheritance (virtual public Base) resolves the Diamond Problem by merging duplicate base copies into one shared sub-object. Abstract classes use pure virtual functions (= 0) as mandatory interfaces.",
      keyConcepts: ["Diamond Problem Ambiguity", "virtual public Base", "Pure Virtual Function (= 0)", "Abstract Base Class", "Virtual Destructor"],
      revisionNotes: "Place virtual public Base on intermediate classes for Diamond Inheritance; a class with >= 1 '= 0' function is abstract and cannot be instantiated."
    }
  },

  "7-3": {
    content: `### 9.3 Constructor and Destructor in Derived Class

#### What Happens During Construction and Destruction?
When you create a derived object, C++ builds it **from the foundation up** (Base first, Derived last), because the derived class's members and logic may depend on the base part already being valid. When the object goes out of scope, C++ tears it down **in exact reverse order (LIFO)** (Derived first, Base last), so the derived destructor can still safely use base members while cleaning up.

#### The 4-Step Construction Order

![Base-to-Derived Constructor & Reverse Destructor Calling Order Timeline](/images/cpp/mod9-derived-ctor-dtor.jpg)
Whenever a derived object is created, C++ follows this exact sequence:
1. **Virtual base classes** are initialized first (by the most-derived class, left-to-right, depth-first).
2. **Direct base classes** are initialized next (in the order they are listed after \`:\` in the class header, *not* the order in the constructor's initializer list).
3. **Data members** of the derived class are initialized in the order they are declared in the class.
4. **The derived constructor body** \`{ ... }\` executes last.

When the object is destroyed, the order is **strictly reversed**:
1. Derived destructor body \`{ ... }\`
2. Derived data members (in reverse declaration order)
3. Direct base class destructors (in reverse order)
4. Virtual base class destructors

\`\`\`text
Construction (Top-Down)                Destruction (Bottom-Up / Reverse)
1. Virtual Base ctor                   1. ~Derived() body
2. Direct Base(s) ctor                 2. Derived members destroyed
3. Derived members initialized         3. ~Direct Base(s)()
4. Derived ctor body                   4. ~Virtual Base()
\`\`\`

\`\`\`cpp
#include <iostream>

class Base {
public:
    Base() { std::cout << "Base constructor\\n"; }
    virtual ~Base() { std::cout << "Base destructor\\n"; }
};

class Derived : public Base {
public:
    Derived() { std::cout << "Derived constructor\\n"; }
    ~Derived() override { std::cout << "Derived destructor\\n"; }
};

int main() {
    Derived d;
}
// Output:
// Base constructor
// Derived constructor
// Derived destructor
// Base destructor
\`\`\`

#### Passing Arguments to Base Constructors
Constructors are not inherited automatically by default. If \`Base\` has a parameterized constructor (and no default constructor), \`Derived\` **must** explicitly invoke \`Base(...)\` in its **member initializer list**:

\`\`\`cpp
class Derived : public Base {
private:
    int y;
public:
    Derived(int x, int yVal) : Base(x), y(yVal) {
        // Base(x) runs BEFORE y(yVal), which runs BEFORE this body!
    }
};
\`\`\`

(In C++11 and later, if \`Derived\` doesn't add new members that need custom initialization, you can also inherit base constructors with \`using Base::Base;\`.)

#### Why Polymorphic Base Classes Need a Virtual Destructor
If you delete a \`Derived\` object through a \`Base*\` pointer:

\`\`\`cpp
Base* ptr = new Derived();
delete ptr; // What happens?
\`\`\`

- If \`~Base()\` is **NOT virtual**: C++ performs static binding and calls **only \`~Base()\`**. \`~Derived()\` never runs, causing **undefined behavior** and leaking any memory/files owned by \`Derived\`.
- If \`~Base()\` **IS virtual**: C++ looks up the real dynamic type at runtime, calls \`~Derived()\` first, and then calls \`~Base()\`.

#### No Virtual Dispatch Inside Constructors or Destructors
Inside \`Base::Base()\` or \`Base::~Base()\`, calling a virtual function will **always** invoke \`Base\`'s version - never \`Derived\`'s override! Why? Because during \`Base::Base()\`, the \`Derived\` part has not been constructed yet; and during \`Base::~Base()\`, the \`Derived\` part has already been destroyed.

#### Common Beginner Mistakes and Pitfalls
1. **Non-virtual base destructor:** Forgetting \`virtual\` on \`~Base()\` when using \`Base*\` polymorphism is one of the most common C++ memory bugs.
2. **Trying to call \`Base(x)\` inside the constructor body:** Writing \`Derived(int x) { Base(x); }\` does NOT initialize your base subobject - it creates a temporary unnamed \`Base\` object and destroys it immediately! Always use \`: Base(x)\` in the initializer list.
3. **Assuming initializer list order controls execution order:** Even if you write \`: y(1), Base(2)\`, \`Base(2)\` still runs first because base classes always initialize before derived members.
4. **Calling virtual methods in constructors/destructors:** Expecting \`Derived::init()\` to run when \`Base::Base()\` calls \`init()\` will surprise you - it calls \`Base::init()\` instead.

#### Key Points to Remember
- Construction runs **Base -> Derived** (virtual bases -> direct bases -> members -> body); destruction runs **Derived -> Base** in exact reverse order.
- Pass arguments to base constructors via the member initializer list (\`: Base(x)\`).
- Always give a polymorphic base class a \`public virtual\` destructor (\`virtual ~Base() = default;\`).
- Virtual functions do not dispatch to derived overrides while inside a constructor or destructor.

#### Practice Exercises
1. Write \`Base\`, \`Member\`, and \`Derived\` classes that print messages in their constructors and destructors, and trace the exact 6-line output.
2. Create a multiple-inheritance class \`Child : public Mother, public Father\` and verify that \`Mother\` constructs before \`Father\` regardless of initializer list order.
3. Demonstrate what happens when deleting a \`Derived*\` via \`Base*\` with and without \`virtual ~Base()\`.

#### Module 9: Quick Revision
- **5 Inheritance Types:** Single, Multiple, Multilevel, Hierarchical, Hybrid.
- **Access Modes:** \`public\` preserves access ("is-a"); \`protected\`/\`private\` restrict it; \`class\` defaults to \`private\` inheritance.
- **Diamond Problem:** Fixed by \`virtual public Base\` on intermediate classes; most-derived class initializes the virtual base.
- **Abstract Class:** Has at least one pure virtual function (\`= 0\`), cannot be instantiated, defines an interface.
- **Lifecycle:** Constructors run Base -> Derived; destructors run Derived -> Base; polymorphic bases must have \`virtual ~Base()\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Base-to-Derived Construction & Reverse Destruction Order',
        code: `#include <iostream>

class Base {
public:
    Base(int x)  { std::cout << "1. Base(" << x << ") constructed\\n"; }
    ~Base()      { std::cout << "4. ~Base() destroyed\\n"; }
};

class Derived : public Base {
private:
    int y;
public:
    Derived(int x, int yVal) : Base(x), y(yVal) {
        std::cout << "2. Derived(" << y << ") constructed\\n";
    }
    ~Derived() { std::cout << "3. ~Derived() destroyed\\n"; }
};

int main() {
    Derived d(10, 20);
    return 0; // Prints 1 -> 2 -> 3 -> 4
}`,
        output: `1. Base(10) constructed
2. Derived(20) constructed
3. ~Derived() destroyed
4. ~Base() destroyed`
      },
      {
        language: 'cpp',
        title: '2. Multiple & Virtual Base Constructor Order',
        code: `#include <iostream>

class VBase {
public:
    VBase()  { std::cout << "1. VBase (virtual base first)\\n"; }
    ~VBase() { std::cout << "6. ~VBase\\n"; }
};

class B1 : virtual public VBase {
public:
    B1()  { std::cout << "2. B1\\n"; }
    ~B1() { std::cout << "5. ~B1\\n"; }
};

class B2 {
public:
    B2()  { std::cout << "3. B2\\n"; }
    ~B2() { std::cout << "4. ~B2\\n"; }
};

// Order: VBase -> B1 -> B2 -> Derived
class Derived : public B1, public B2 {
public:
    Derived()  { std::cout << "-> Derived body\\n"; }
    ~Derived() { std::cout << "-> ~Derived body\\n"; }
};

int main() {
    Derived d;
    return 0;
}`,
        output: `1. VBase (virtual base first)
2. B1
3. B2
-> Derived body
-> ~Derived body
4. ~B2
5. ~B1
6. ~VBase`
      }
    ],
    aiSummary: {
      summary: "Base constructors always run before Derived constructors (virtual bases -> direct bases -> members -> body); Destructors always run in exact reverse order.",
      keyConcepts: ["4-Step Construction Order", "Reverse LIFO Destruction", "Initializer List Base(x)", "using Base::Base; (C++11)", "No Virtual Dispatch in Ctor/Dtor"],
      revisionNotes: "Construction goes Base -> Derived; Destruction goes Derived -> Base. Always pass base args via : Base(x)."
    }
  }
};

