"use strict";
// interest.ts - replaces interest_1.js, interest_2.js, interest_4.js and the inline script
// Build: tsc interest.ts --target ES2020 --strict
const MoneyDigits = 2;
const PeriodDigits = 2;
const RateDigits = 4;
const HintMessage = "Input at least 3 values";
const MissingMessage = "Fill in the marked fields";
const NoResultMessage = "No result for these values";
/* ---------- Formulas ---------- */
// Growth per period. A rate below -100% has no meaning.
function CalcGrowth(RatePercent) {
    return RatePercent < -100 ? NaN : 1 + RatePercent / 100;
}
// sintpayy
function CalcTotalValue(Periods, RatePercent, Deposit) {
    return Deposit * Math.pow(CalcGrowth(RatePercent), Periods);
}
// sintpayx
function CalcDepositValue(Periods, RatePercent, Total) {
    return Total / Math.pow(CalcGrowth(RatePercent), Periods);
}
// sintpaym
function CalcPeriodsValue(RatePercent, Deposit, Total) {
    return Math.log(Total / Deposit) / Math.log(CalcGrowth(RatePercent));
}
// sintpayr
function CalcRateValue(Periods, Deposit, Total) {
    if (Periods === 0)
        return NaN;
    return (Math.pow(Total / Deposit, 1 / Periods) - 1) * 100;
}
function RoundTo(Value, Digits) {
    const Scale = Math.pow(10, Digits);
    return Math.round(Value * Scale) / Scale;
}
/* ---------- Page access ---------- */
function GetElement(Selector) {
    const Found = document.querySelector(Selector);
    if (!Found)
        throw new Error(`Element not found: ${Selector}`);
    return Found;
}
function GetInput(Name) {
    return GetElement(`input[name="${Name}"]`);
}
function ShowStatus(Message) {
    GetElement("#fdstatus").value = Message;
}
// Returns NaN when the field is blank or not a number. "1,000" is read as 1000.
function ReadField(Name) {
    const FieldText = GetInput(Name).value.replace(/,/g, "").trim();
    return FieldText === "" ? NaN : Number(FieldText);
}
function MarkField(Name, IsInvalid) {
    GetInput(Name).setAttribute("aria-invalid", String(IsInvalid));
}
// calbase
function UpdateSummary() {
    const Deposit = RoundTo(ReadField("fdsave"), MoneyDigits);
    GetInput("fdtotalbase").value = String(Deposit);
    GetInput("fdtotalinter").value = String(RoundTo(ReadField("fdtotal") - Deposit, MoneyDigits));
}
// Shared flow of the four buttons: read 3 fields, calculate, write the 4th.
function RunCalculation(Target, Sources, Formula, Digits) {
    GetInput("fdtotalbase").value = "";
    GetInput("fdtotalinter").value = "";
    MarkField(Target, false);
    const [First, Second, Third] = Sources.map(ReadField);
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
function CalcSave() {
    RunCalculation("fdsave", ["fdmonth", "fdrate", "fdtotal"], CalcDepositValue, MoneyDigits);
}
// calperiod
function CalcPeriod() {
    RunCalculation("fdmonth", ["fdrate", "fdsave", "fdtotal"], CalcPeriodsValue, PeriodDigits);
}
// calrate
function CalcRate() {
    RunCalculation("fdrate", ["fdmonth", "fdsave", "fdtotal"], CalcRateValue, RateDigits);
}
// caltotal
function CalcTotal() {
    RunCalculation("fdtotal", ["fdmonth", "fdrate", "fdsave"], CalcTotalValue, MoneyDigits);
}
function BindButton(Name, Handler) {
    GetElement(`button[name="${Name}"]`).addEventListener("click", Handler);
}
BindButton("btsave", CalcSave);
BindButton("btperiod", CalcPeriod);
BindButton("btrate", CalcRate);
BindButton("bttotal", CalcTotal);
