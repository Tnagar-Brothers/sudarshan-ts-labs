/**
 * Class Room Exe:
 * ==============
 * Create an Abstract class called EmployeeAbstract with 2 Concrete method and 2 abstract method
 * Create a child class called HDFC and have 2 impl method and 1 one method belongs to child alone.
 * Create a 2 ways of object and invoke all the possible methods
 */

// ─────────────────────────────────────────────────────────────
//  ABSTRACT CLASS – EmployeeAbstract
//  • Cannot be instantiated directly (new EmployeeAbstract() → ❌)
//  • Defines the blueprint every child bank MUST follow
// ─────────────────────────────────────────────────────────────
abstract class EmployeeAbstract {
  // ── Properties ───────────────────────────────────────────
  employeeId: number;
  employeeName: string;
  department: string;

  constructor(employeeId: number, employeeName: string, department: string) {
    this.employeeId = employeeId;
    this.employeeName = employeeName;
    this.department = department;
  }

  // ── Concrete Method 1 ─────────────────────────────────────
  // Has a full body – inherited and used as-is by every child
  displayEmployeeInfo(): void {
    console.log(`\n👤  Employee ID   : ${this.employeeId}`);
    console.log(`    Name         : ${this.employeeName}`);
    console.log(`    Department   : ${this.department}`);
  }

  // ── Concrete Method 2 ─────────────────────────────────────
  generateEmployeeCode(): string {
    const code = `EMP-${this.department.substring(0, 3).toUpperCase()}-${this.employeeId}`;
    console.log(`    Employee Code: ${code}`);
    return code;
  }

  // ── Abstract Method 1 ─────────────────────────────────────
  // No body – every child class MUST provide its own implementation
  abstract calculateSalary(baseSalary: number): number;

  // ── Abstract Method 2 ─────────────────────────────────────
  // No body – every child class MUST provide its own implementation
  abstract getJobRole(): string;
}

// ─────────────────────────────────────────────────────────────
//  CHILD CLASS – HDFC
//  • extends EmployeeAbstract → must implement both abstract methods
//  • adds its own properties and 1 exclusive child method
// ─────────────────────────────────────────────────────────────
class HDFC extends EmployeeAbstract {
  // ── Child-only properties ─────────────────────────────────
  branchCode: string;
  performanceRating: number;   // 1–5 scale
  isRelationshipManager: boolean;

  constructor(
    employeeId: number,
    employeeName: string,
    department: string,
    branchCode: string,
    performanceRating: number,
    isRelationshipManager: boolean
  ) {
    super(employeeId, employeeName, department); // wires parent constructor
    this.branchCode = branchCode;
    this.performanceRating = performanceRating;
    this.isRelationshipManager = isRelationshipManager;
  }

  // ── Implementation of Abstract Method 1 ──────────────────
  calculateSalary(baseSalary: number): number {
    // HDFC rule: bonus = 10% per rating point, extra 5% for Relationship Managers
    const bonus = baseSalary * (this.performanceRating * 0.10);
    const rmAllowance = this.isRelationshipManager ? baseSalary * 0.05 : 0;
    const totalSalary = baseSalary + bonus + rmAllowance;
    console.log(`    Base Salary  : ₹${baseSalary.toLocaleString()}`);
    console.log(`    Bonus        : ₹${bonus.toLocaleString()}`);
    console.log(`    RM Allowance : ₹${rmAllowance.toLocaleString()}`);
    console.log(`    Total Salary : ₹${totalSalary.toLocaleString()}`);
    return totalSalary;
  }

  // ── Implementation of Abstract Method 2 ──────────────────
  getJobRole(): string {
    const role = this.isRelationshipManager
      ? "Relationship Manager"
      : "Banking Officer";
    console.log(`    Job Role     : ${role}`);
    return role;
  }

  // ── Child-only Method (belongs to HDFC alone) ─────────────
  generateHDFCBadge(): void {
    console.log(`\n  ┌──────────────────────────────────────┐`);
    console.log(`  │  🏦  HDFC BANK – EMPLOYEE BADGE        │`);
    console.log(`  │  Name   : ${this.employeeName.padEnd(27)}│`);
    console.log(`  │  Code   : ${this.generateEmployeeCode().padEnd(27)}│`);
    console.log(`  │  Branch : ${this.branchCode.padEnd(27)}│`);
    console.log(`  │  Role   : ${this.getJobRole().padEnd(27)}│`);
    console.log(`  │  Rating : ${"⭐".repeat(this.performanceRating).padEnd(27)}│`);
    console.log(`  └──────────────────────────────────────┘`);
  }
}

// ─────────────────────────────────────────────────────────────
//  OBJECT CREATION – 2 WAYS
// ─────────────────────────────────────────────────────────────

console.log("=".repeat(55));
console.log("  P13 – Abstract Class Demo: EmployeeAbstract & HDFC");
console.log("=".repeat(55));

// ── WAY 1: Variable typed as the CHILD class (HDFC) ──────────
// Gives access to ALL methods: concrete + abstract impls + child-only
console.log("\n── Way 1: Reference type = HDFC (child type) ────");
const hdfcEmployee1: HDFC = new HDFC(
  101,
  "Priya Sharma",
  "Loans",
  "MUM-042",
  4,
  true
);

hdfcEmployee1.displayEmployeeInfo();        // concrete method 1 (inherited)
hdfcEmployee1.generateEmployeeCode();       // concrete method 2 (inherited)
console.log("\n  Salary Calculation:");
hdfcEmployee1.calculateSalary(50_000);      // abstract method 1 – implemented
console.log();
hdfcEmployee1.getJobRole();                 // abstract method 2 – implemented
hdfcEmployee1.generateHDFCBadge();          // child-only method ✅ accessible

// ── WAY 2: Variable typed as the ABSTRACT parent ─────────────
// Gives access to concrete methods + abstract method impls
// Does NOT expose child-only methods through this reference
console.log("\n── Way 2: Reference type = EmployeeAbstract (parent type) ──");
const hdfcEmployee2: EmployeeAbstract = new HDFC(
  202,
  "Arjun Mehta",
  "Investments",
  "DEL-011",
  5,
  false
);

hdfcEmployee2.displayEmployeeInfo();        // concrete method 1 ✅
hdfcEmployee2.generateEmployeeCode();       // concrete method 2 ✅
console.log("\n  Salary Calculation:");
hdfcEmployee2.calculateSalary(70_000);      // abstract method 1 impl ✅
console.log();
hdfcEmployee2.getJobRole();                 // abstract method 2 impl ✅
// hdfcEmployee2.generateHDFCBadge();       // ❌ Not visible – parent type doesn't know about child-only method

// ── Casting parent ref back to child to unlock child-only method
console.log("\n── Casting parent ref → child to reach child-only method ──");
(hdfcEmployee2 as HDFC).generateHDFCBadge();  // ✅ cast unlocks it

// ── instanceof check ─────────────────────────────────────────
console.log("\n── instanceof checks ────────────────────────────");
console.log(`  hdfcEmployee1 instanceof HDFC             : ${hdfcEmployee1 instanceof HDFC}`);
console.log(`  hdfcEmployee1 instanceof EmployeeAbstract : ${hdfcEmployee1 instanceof EmployeeAbstract}`);
console.log(`  hdfcEmployee2 instanceof HDFC             : ${hdfcEmployee2 instanceof HDFC}`);
console.log(`  hdfcEmployee2 instanceof EmployeeAbstract : ${hdfcEmployee2 instanceof EmployeeAbstract}`);

// new EmployeeAbstract(...)  →  ❌ Cannot instantiate an abstract class

console.log("\n" + "=".repeat(55));


/**
 * Output is 
 * 
 * npx ts-node P13_Exercise_Abstract.ts 2>&1
 * 
 * =======================================================
  P13 – Abstract Class Demo: EmployeeAbstract & HDFC
=======================================================

── Way 1: Reference type = HDFC (child type) ────

👤  Employee ID   : 101
    Name         : Priya Sharma
    Department   : Loans
    Employee Code: EMP-LOA-101

  Salary Calculation:
    Base Salary  : ₹50,000
    Bonus        : ₹20,000
    RM Allowance : ₹2,500
    Total Salary : ₹72,500

    Job Role     : Relationship Manager

  ┌──────────────────────────────────────┐
  │  🏦  HDFC BANK – EMPLOYEE BADGE        │
  │  Name   : Priya Sharma               │
    Employee Code: EMP-LOA-101
  │  Code   : EMP-LOA-101                │
  │  Branch : MUM-042                    │
    Job Role     : Relationship Manager
  │  Role   : Relationship Manager       │
  │  Rating : ⭐⭐⭐⭐                       │
  └──────────────────────────────────────┘

── Way 2: Reference type = EmployeeAbstract (parent type) ──

👤  Employee ID   : 202
    Name         : Arjun Mehta
    Department   : Investments
    Employee Code: EMP-INV-202

  Salary Calculation:
    Base Salary  : ₹70,000
    Bonus        : ₹35,000
    RM Allowance : ₹0
    Total Salary : ₹105,000

    Job Role     : Banking Officer

── Casting parent ref → child to reach child-only method ──

  ┌──────────────────────────────────────┐
  │  🏦  HDFC BANK – EMPLOYEE BADGE        │
  │  Name   : Arjun Mehta                │
    Employee Code: EMP-INV-202
  │  Code   : EMP-INV-202                │
  │  Branch : DEL-011                    │
    Job Role     : Banking Officer
  │  Role   : Banking Officer            │
  │  Rating : ⭐⭐⭐⭐⭐                      │
  └──────────────────────────────────────┘

── instanceof checks ────────────────────────────
  hdfcEmployee1 instanceof HDFC             : true
  hdfcEmployee1 instanceof EmployeeAbstract : true
  hdfcEmployee2 instanceof HDFC             : true
  hdfcEmployee2 instanceof EmployeeAbstract : true

=======================================================
sudarshangovindraju@mac sudarshan-ts-labs % 
 */