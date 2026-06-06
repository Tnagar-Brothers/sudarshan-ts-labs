/**
 * Class Room Exe: <same class room example but little simple and basic for easy understanding>
 * ==============
 * Create an Abstract class called EmployeeAbstract with 2 Concrete method and 2 abstract method
 * Create a child class called HDFC and have 2 impl method and 1 one method belongs to child alone.
 * Create a 2 ways of object and invoke all the possible methods
 */

// ── ABSTRACT CLASS ────────────────────────────────────────────
abstract class EmployeeAbstract2 {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  // Concrete Method 1
  greet(): void {
    console.log("Hello, my name is " + this.name);
  }

  // Concrete Method 2
  showCompany(): void {
    console.log("I work at a bank");
  }

  // Abstract Method 1 – child must implement
  abstract getRole(): string;

  // Abstract Method 2 – child must implement
  abstract getSalary(): number;
}

// ── CHILD CLASS ───────────────────────────────────────────────
class HDFC2 extends EmployeeAbstract2 {

  // Abstract Method 1 – implementation
  getRole(): string {
    return "HDFC Loan Officer";
  }

  // Abstract Method 2 – implementation
  getSalary(): number {
    return 75000;
  }

  // Child-only method
  showBranch(): void {
    console.log("Branch: HDFC Mumbai");
  }
}

// ── WAY 1: Object typed as HDFC (child type) ──────────────────
const emp1: HDFC2 = new HDFC2("Priya");

emp1.greet();                                      // concrete method 1
emp1.showCompany();                                // concrete method 2
console.log(emp1.getRole());                       // abstract method 1 impl
console.log(emp1.getSalary());                     // abstract method 2 impl
emp1.showBranch();                                 // child-only method

// ── WAY 2: Object typed as EmployeeAbstract (parent type) ─────
const emp2: EmployeeAbstract2 = new HDFC2("Arjun");

emp2.greet();                                      // concrete method 1
emp2.showCompany();                                // concrete method 2
console.log(emp2.getRole());                       // abstract method 1 impl
console.log(emp2.getSalary());                     // abstract method 2 impl
// emp2.showBranch()                               // ❌ not visible on parent type
(emp2 as HDFC2).showBranch();                       // ✅ cast to child to access it


/**
 * 
 * Output: 
 * 
 * npx ts-node P13b_Exercise_Abstract_Simple.ts 2>&1
 * 
 * 
 * sudarshangovindraju@mac sudarshan-ts-labs % npx ts-node P13b_Exercise_Abstract_Simple.ts 2>&1
Hello, my name is Priya
I work at a bank
HDFC Loan Officer
75000
Branch: HDFC Mumbai
Hello, my name is Arjun
I work at a bank
HDFC Loan Officer
75000
Branch: HDFC Mumbai
sudarshangovindraju@mac sudarshan-ts-labs % 
 */


/**
 * 
 * Just for your knowledge :
 * 
 * 
 * P13b_Exercise_Abstract_Simple.ts
what is ths "2>&1" in npx ts-node P13b_Exercise_Abstract_Simple.ts 2>&1 ?
2>&1 is a shell output redirection operator. It has nothing to do with TypeScript or Node — it's pure shell syntax.

What the numbers mean:

1 = stdout — normal output (what console.log prints)
2 = stderr — error output (what error messages print)
What 2>&1 does:

It redirects stderr (2) into wherever stdout (1) is currently going.


npx ts-node file.ts   2>&1
│                     │
│                     └── "send stderr to the same place as stdout"
└── normal command
Why I used it:

Without it, if TypeScript throws a compile error, that error goes to stderr and I might not see it in my tool output. By merging both streams, I capture everything — normal output AND errors — in one place.

Quick example to make it concrete:


# Without 2>&1 — errors go to a different stream, may not be captured
npx ts-node file.ts

# With 2>&1 — stdout and stderr both come through together
npx ts-node file.ts 2>&1
Think of it as: "also show me the error channel alongside the normal output channel."
 * 
 */