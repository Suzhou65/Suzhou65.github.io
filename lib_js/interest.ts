// interest.ts - replaces interest_1.js, interest_2.js, interest_4.js and the inline script
// Build: tsc interest.ts --target ES2020 --strict

type FieldName = "fdsave" | "fdmonth" | "fdrate" | "fdtotal";
type OutputName = "fdtotalbase" | "fdtotalinter";
type ButtonName = "btsave" | "btperiod" | "btrate" | "bttotal";

const MoneyDigits = 2;
const PeriodDigits = 2;
const RateDigits = 4;

const HintMessage = "Input at least 3 values";
const MissingMessage = "Fill in the marked fields";
const NoResultMessage = "No result for these values";

/* ---------- Formulas ---------- */

// Growth per period. A rate below -100% has no meaning.
function CalcGrowth(RatePercent: number): number {
	return RatePercent < -100 ? NaN : 1 + RatePercent / 100;
}

// sintpayy
function CalcTotalValue(Periods: number, RatePercent: number, Deposit: number): number {
	return Deposit * Math.pow(CalcGrowth(RatePercent), Periods);
}

// sintpayx
function CalcDepositValue(Periods: number, RatePercent: number, Total: number): number {
	return Total / Math.pow(CalcGrowth(RatePercent), Periods);
}

// sintpaym
function CalcPeriodsValue(RatePercent: number, Deposit: number, Total: number): number {
	return Math.log(Total / Deposit) / Math.log(CalcGrowth(RatePercent));
}

// sintpayr
function CalcRateValue(Periods: number, Deposit: number, Total: number): number {
	if (Periods === 0) return NaN;
	return (Math.pow(Total / Deposit, 1 / Periods) - 1) * 100;
}

function RoundTo(Value: number, Digits: number): number {
	const Scale = Math.pow(10, Digits);
	return Math.round(Value * Scale) / Scale;
}

/* ---------- Page access ---------- */

function GetElement<ElementType extends Element>(Selector: string): ElementType {
	const Found = document.querySelector<ElementType>(Selector);
	if (!Found) throw new Error(`Element not found: ${Selector}`);
	return Found;
}

function GetInput(Name: FieldName | OutputName): HTMLInputElement {
	return GetElement<HTMLInputElement>(`input[name="${Name}"]`);
}

function ShowStatus(Message: string): void {
	GetElement<HTMLOutputElement>("#fdstatus").value = Message;
}

// Returns NaN when the field is blank or not a number. "1,000" is read as 1000.
function ReadField(Name: FieldName): number {
	const FieldText = GetInput(Name).value.replace(/,/g, "").trim();
	return FieldText === "" ? NaN : Number(FieldText);
}

function MarkField(Name: FieldName, IsInvalid: boolean): void {
	GetInput(Name).setAttribute("aria-invalid", String(IsInvalid));
}

// calbase
function UpdateSummary(): void {
	const Deposit = RoundTo(ReadField("fdsave"), MoneyDigits);
	GetInput("fdtotalbase").value = String(Deposit);
	GetInput("fdtotalinter").value = String(RoundTo(ReadField("fdtotal") - Deposit, MoneyDigits));
}

// Shared flow of the four buttons: read 3 fields, calculate, write the 4th.
function RunCalculation(
	Target: FieldName,
	Sources: [FieldName, FieldName, FieldName],
	Formula: (First: number, Second: number, Third: number) => number,
	Digits: number
): void {
	GetInput("fdtotalbase").value = "";
	GetInput("fdtotalinter").value = "";
	MarkField(Target, false);

	const [First, Second, Third] = Sources.map(ReadField) as [number, number, number];
	const InvalidFlags = [First, Second, Third].map((Value) => !Number.isFinite(Value));
	Sources.forEach((Name, Index) => MarkField(Name, InvalidFlags[Index] === true));
	if (InvalidFlags.includes(true)) {
		ShowStatus(MissingMessage);
		return;
	}

	const Result = RoundTo(Formula(First, Second, Third), Digits);
	if (!Number.isFinite(Result)) {
		ShowStatus(NoResultMessage);
		return;
	}

	GetInput(Target).value = String(Result);
	UpdateSummary();
	ShowStatus(HintMessage);
}

/* ---------- Buttons ---------- */

// calsave
function CalcSave(): void {
	RunCalculation("fdsave", ["fdmonth", "fdrate", "fdtotal"], CalcDepositValue, MoneyDigits);
}

// calperiod
function CalcPeriod(): void {
	RunCalculation("fdmonth", ["fdrate", "fdsave", "fdtotal"], CalcPeriodsValue, PeriodDigits);
}

// calrate
function CalcRate(): void {
	RunCalculation("fdrate", ["fdmonth", "fdsave", "fdtotal"], CalcRateValue, RateDigits);
}

// caltotal
function CalcTotal(): void {
	RunCalculation("fdtotal", ["fdmonth", "fdrate", "fdsave"], CalcTotalValue, MoneyDigits);
}

function BindButton(Name: ButtonName, Handler: () => void): void {
	GetElement<HTMLButtonElement>(`button[name="${Name}"]`).addEventListener("click", Handler);
}

BindButton("btsave", CalcSave);
BindButton("btperiod", CalcPeriod);
BindButton("btrate", CalcRate);
BindButton("bttotal", CalcTotal);
