// ─────────────────────────────────────────────────────────────
//  P11 – Inheritance in TypeScript: Bank → ChildBank
// ─────────────────────────────────────────────────────────────

// ── PARENT CLASS ─────────────────────────────────────────────
class Bank {
  // public  → accessible everywhere
  bankName: string;
  country: string;
  foundedYear: number;

  // protected → accessible in this class AND any child class
  protected interestRate: number;   // annual %, e.g. 3.5
  protected reserveRatio: number;   // e.g. 10 (means 10%)

  // private → accessible ONLY in this class, hidden from children
  private regulatoryLicenseKey: string;

  constructor(
    bankName: string,
    country: string,
    foundedYear: number,
    interestRate: number,
    reserveRatio: number,
    regulatoryLicenseKey: string
  ) {
    this.bankName = bankName;
    this.country = country;
    this.foundedYear = foundedYear;
    this.interestRate = interestRate;
    this.reserveRatio = reserveRatio;
    this.regulatoryLicenseKey = regulatoryLicenseKey;
  }

  // ── Parent methods ────────────────────────────────────────
  displayInfo(): void {
    console.log(`\n🏦  Bank: ${this.bankName}`);
    console.log(`    Country      : ${this.country}`);
    console.log(`    Founded      : ${this.foundedYear}`);
    console.log(`    Interest Rate: ${this.interestRate}%`);
    console.log(`    Reserve Ratio: ${this.reserveRatio}%`);
  }

  calculateSimpleInterest(principal: number, years: number): number {
    return (principal * this.interestRate * years) / 100;
  }

  // private method – only callable inside Bank, NOT in child
  private verifyLicense(): boolean {
    return this.regulatoryLicenseKey.startsWith("LIC-");
  }

  isLicensed(): boolean {
    return this.verifyLicense(); // child cannot call verifyLicense directly
  }
}

// ── CHILD CLASS ───────────────────────────────────────────────
class ChildBank extends Bank {
  // Own (child-only) properties
  parentBankName: string;
  branchCity: string;
  totalBranches: number;

  // protected – accessible to further sub-classes
  protected specialServiceFeePercent: number;

  constructor(
    bankName: string,
    country: string,
    foundedYear: number,
    interestRate: number,
    reserveRatio: number,
    regulatoryLicenseKey: string,
    parentBankName: string,
    branchCity: string,
    totalBranches: number,
    specialServiceFeePercent: number
  ) {
    // super() MUST be called first – wires up the parent constructor
    super(bankName, country, foundedYear, interestRate, reserveRatio, regulatoryLicenseKey);

    this.parentBankName = parentBankName;
    this.branchCity = branchCity;
    this.totalBranches = totalBranches;
    this.specialServiceFeePercent = specialServiceFeePercent;
  }

  // ── Method OVERRIDE (extends parent behaviour) ────────────
  override displayInfo(): void {
    super.displayInfo();   // reuse parent logic first
    console.log(`    Parent Bank  : ${this.parentBankName}`);
    console.log(`    City         : ${this.branchCity}`);
    console.log(`    Branches     : ${this.totalBranches}`);
    console.log(`    Service Fee  : ${this.specialServiceFeePercent}%`);
  }

  // ── Child-only method using inherited protected properties ─
  calculateCompoundInterest(principal: number, years: number): number {
    // uses this.interestRate (protected – inherited from Bank)
    const rate = this.interestRate / 100;
    return +(principal * Math.pow(1 + rate, years) - principal).toFixed(2);
  }

  applyServiceFee(amount: number): number {
    return +(amount * (this.specialServiceFeePercent / 100)).toFixed(2);
  }

  // ── Child-only method that touches protected reserveRatio ─
  minimumBalance(depositAmount: number): number {
    return +(depositAmount * (this.reserveRatio / 100)).toFixed(2);
  }

  subsidiarySummary(): string {
    return `${this.bankName} is a subsidiary of ${this.parentBankName} operating in ${this.branchCity}.`;
  }
}

// ─────────────────────────────────────────────────────────────
//  INSTANTIATION & INVOCATION
// ─────────────────────────────────────────────────────────────

console.log("=".repeat(55));
console.log("  P11 – Inheritance Demo: Bank & ChildBank");
console.log("=".repeat(55));

// ── Create a parent bank instance ────────────────────────────
const nationalBank = new Bank(
  "National Reserve Bank",
  "India",
  1935,
  4.5,   // interestRate
  10,    // reserveRatio
  "LIC-NRB-2024"
);

// ── Create a child bank instance ─────────────────────────────
const cityBank = new ChildBank(
  "City Commercial Bank",
  "India",
  2005,
  6.2,   // interestRate (overrides parent's default in its own context)
  12,    // reserveRatio
  "LIC-CCB-2024",
  "National Reserve Bank",  // parentBankName
  "Mumbai",
  45,    // totalBranches
  1.5    // specialServiceFeePercent
);

// ── Parent bank usage ─────────────────────────────────────────
console.log("\n──── PARENT BANK ────────────────────────────────");
nationalBank.displayInfo();

const simpleInterest = nationalBank.calculateSimpleInterest(100_000, 3);
console.log(`\n  Simple Interest on ₹1,00,000 for 3 years: ₹${simpleInterest}`);

console.log(`  Is licensed? ${nationalBank.isLicensed()}`);

// nationalBank.regulatoryLicenseKey  → ❌ Error: private, inaccessible outside class
// nationalBank.interestRate          → ❌ Error: protected, inaccessible outside class hierarchy

// ── Child bank usage ──────────────────────────────────────────
console.log("\n──── CHILD BANK (inherits from parent) ──────────");
cityBank.displayInfo();   // overridden – prints parent info THEN child extras

const compoundInterest = cityBank.calculateCompoundInterest(100_000, 3);
console.log(`\n  Compound Interest on ₹1,00,000 for 3 years : ₹${compoundInterest}`);

const serviceFee = cityBank.applyServiceFee(50_000);
console.log(`  Service fee on ₹50,000 transaction         : ₹${serviceFee}`);

const minBal = cityBank.minimumBalance(200_000);
console.log(`  Minimum reserve balance for ₹2,00,000 deposit: ₹${minBal}`);

console.log(`\n  ${cityBank.subsidiarySummary()}`);

// Inherited methods work on child instance too
const simpleFromChild = cityBank.calculateSimpleInterest(100_000, 2);
console.log(`  Simple Interest (inherited method): ₹${simpleFromChild}`);

console.log(`  Is licensed (inherited method)?  ${cityBank.isLicensed()}`);

// ── instanceof checks ─────────────────────────────────────────
console.log("\n──── instanceof checks ──────────────────────────");
console.log(`  nationalBank instanceof Bank       : ${nationalBank instanceof Bank}`);
console.log(`  cityBank     instanceof ChildBank  : ${cityBank instanceof ChildBank}`);
console.log(`  cityBank     instanceof Bank       : ${cityBank instanceof Bank}`);  // true – child IS-A parent
console.log(`  nationalBank instanceof ChildBank  : ${nationalBank instanceof ChildBank}`); // false

// ── Access modifier summary ───────────────────────────────────
console.log("\n──── Access Modifier Quick Reference ────────────");
console.log("  public    bankName       :", cityBank.bankName);    // ✅ anywhere
console.log("  public    branchCity     :", cityBank.branchCity);  // ✅ child public prop
// console.log(cityBank.interestRate);           // ❌ protected – only in class & children
// console.log(cityBank.regulatoryLicenseKey);   // ❌ private  – only inside Bank class

console.log("\n" + "=".repeat(55));



/**
 * Output
 * 
 * sudarshangovindraju@mac sudarshan-ts-labs % npx ts-node P11_Exercise_Inheritance.ts 2>&1
=======================================================
  P11 – Inheritance Demo: Bank & ChildBank
=======================================================

──── PARENT BANK ────────────────────────────────

🏦  Bank: National Reserve Bank
    Country      : India
    Founded      : 1935
    Interest Rate: 4.5%
    Reserve Ratio: 10%

  Simple Interest on ₹1,00,000 for 3 years: ₹13500
  Is licensed? true

──── CHILD BANK (inherits from parent) ──────────

🏦  Bank: City Commercial Bank
    Country      : India
    Founded      : 2005
    Interest Rate: 6.2%
    Reserve Ratio: 12%
    Parent Bank  : National Reserve Bank
    City         : Mumbai
    Branches     : 45
    Service Fee  : 1.5%

  Compound Interest on ₹1,00,000 for 3 years : ₹19777.03
  Service fee on ₹50,000 transaction         : ₹750
  Minimum reserve balance for ₹2,00,000 deposit: ₹24000

  City Commercial Bank is a subsidiary of National Reserve Bank operating in Mumbai.
  Simple Interest (inherited method): ₹12400
  Is licensed (inherited method)?  true

──── instanceof checks ──────────────────────────
  nationalBank instanceof Bank       : true
  cityBank     instanceof ChildBank  : true
  cityBank     instanceof Bank       : true
  nationalBank instanceof ChildBank  : false

──── Access Modifier Quick Reference ────────────
  public    bankName       : City Commercial Bank
  public    branchCity     : Mumbai

=======================================================
sudarshangovindraju@mac sudarshan-ts-labs % 
 * 
 */