import { SCHOOLS } from "./schools";
import type { Lesson, Setup, Subject, Timetable } from "./types";

export function slug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const S = (name: string, note?: string, tracked = true, advisory = false): Subject => ({
  id: slug(name),
  name,
  tracked,
  note,
  ...(advisory ? { advisory } : {}),
});
const L = (name: string, count: number, slot: string, selfStudy = false): Lesson => ({
  subjectId: slug(name),
  count,
  slot,
  ...(selfStudy ? { selfStudy } : {}),
});

/** RAM 9.b, 2. perioodi tunniplaan (02.11–18.12.2026). Tuesday is self-study. */
const RAM9B_P2: Timetable = {
  1: [L("Klassijuhataja tund", 1, "1"), L("Ajalugu", 1, "2"), L("Kirjandus", 2, "3–4"), L("Inglise keel", 1, "5"), L("Matemaatika", 2, "6–7")],
  2: [
    L("Matemaatika", 1, "1", true),
    L("Bioloogia", 1, "2", true),
    L("Hispaania keel", 1, "3", true),
    L("Ajalugu", 1, "4", true),
    L("Ühiskonnaõpetus", 1, "5", true),
  ],
  3: [L("Geograafia", 2, "1–2"), L("Füüsika", 2, "3–4"), L("Keemia", 2, "5–6"), L("Muusika", 1, "7")],
  4: [L("Hispaania keel", 2, "1–2"), L("Matemaatika", 2, "3–4"), L("Vaikuse tuba", 2, "5–6"), L("Ühiskonnaõpetus", 1, "7"), L("Inglise keel", 1, "8")],
  5: [L("Eesti keel", 2, "1–2"), L("Kehaline kasvatus", 2, "3–4"), L("Bioloogia", 1, "5"), L("Inglise keel", 1, "6")],
};

const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

/** Subjects that end with II periood (RAM 9. klass), so a guessed later timetable must not count them. */
export const ENDS_WITH_P2 = ["vaikuse-tuba"];
export const withoutEnded = (t: Timetable): Timetable =>
  Object.fromEntries(Object.entries(t).map(([d, day]) => [d, day.filter((l) => !ENDS_WITH_P2.includes(l.subjectId))])) as Timetable;

/** RAM bell times 2026/27 (from ramkool.edupage.org). */
export const RAM_PERIOD_TIMES: Record<string, { start: string; end: string }> = {
  "1": { start: "09:00", end: "09:40" },
  "2": { start: "09:50", end: "10:30" },
  "3": { start: "10:40", end: "11:20" },
  "4": { start: "11:30", end: "12:10" },
  "5": { start: "12:50", end: "13:30" },
  "6": { start: "13:40", end: "14:20" },
  "7": { start: "14:30", end: "15:10" },
  "8": { start: "15:20", end: "16:00" },
  "9": { start: "16:00", end: "16:45" },
};

export function ram9bTemplate(): Setup {
  const ram = SCHOOLS.find((s) => s.id === "ram")!;
  return {
    version: 1,
    schoolId: "ram",
    schoolName: ram.name,
    className: "9.b",
    windowName: "I poolaasta 2026/27",
    windowStart: "2026-09-01",
    windowEnd: "2027-01-25",
    rule: clone(ram.rule),
    subjects: [
      S("Matemaatika"),
      S("Eesti keel"),
      S("Kirjandus"),
      S("Inglise keel"),
      S("Hispaania keel"),
      S("Füüsika"),
      S("Keemia"),
      S("Bioloogia"),
      S("Geograafia"),
      S("Ajalugu"),
      S("Ühiskonnaõpetus"),
      S("Kehaline kasvatus"),
      S("Muusika", "Hinne alles aasta lõpus, tegelik varu on suurem.", true, true),
      S("Klassijuhataja tund", "Hinnet ei saa, seega MH reegel ei pruugi kehtida.", true, true),
      S("Kunst", "Hinne pandi juba 1. perioodi lõpus.", false),
      S("Vaikuse tuba", "Stuudiumis: Tööõpetus."),
    ],
    baselineLabel: "1. periood (01.09–20.10), tunnid käsitsi loetud",
    baseline: {
      matemaatika: 35,
      "eesti-keel": 14,
      kirjandus: 14,
      "inglise-keel": 21,
      "hispaania-keel": 21,
      fuusika: 14,
      keemia: 14,
      bioloogia: 14,
      geograafia: 14,
      ajalugu: 14,
      uhiskonnaopetus: 14,
      "kehaline-kasvatus": 14,
      muusika: 7,
      "klassijuhataja-tund": 8,
      "vaikuse-tuba": 7,
    },
    segments: [
      { id: "p2", name: "2. periood", start: "2026-11-02", end: "2026-12-18", timetable: clone(RAM9B_P2) },
      { id: "p3", name: "3. periood", start: "2027-01-05", end: "2027-02-19", timetable: withoutEnded(clone(RAM9B_P2)), assumed: true },
    ],
    holidays: [],
    periodTimes: clone(RAM_PERIOD_TIMES),
  };
}

export const emptyTimetable = (): Timetable => ({ 1: [], 2: [], 3: [], 4: [], 5: [] });

/**
 * The old 9.b example listed Vaikuse tuba as an uncounted "Tööõpetus". It does count towards the 25% rule.
 * The old subject id is kept so logged absences stay attached.
 */
function countVaikuseTuba(s: Setup): void {
  const old = s.subjects.find((x) => x.id === "tooopetus" && !x.tracked && x.note === "Ei lähe poolaasta arvestusse.");
  const p2 = s.segments.find((g) => g.id === "p2");
  if (!old || !p2) return;
  Object.assign(old, { name: "Vaikuse tuba", tracked: true, note: "Stuudiumis: Tööõpetus." });
  s.baseline[old.id] = 7;
  const day = p2.timetable[4];
  const at = day.findIndex((l) => Number.parseInt(l.slot, 10) > 5);
  day.splice(at < 0 ? day.length : at, 0, { subjectId: old.id, count: 2, slot: "5–6" });
}

/** Upgrade setups saved by older versions: RAM setups gain the `advisory` flag and bell times. */
/** RAM's MH is provisional (õppenõukogu decides); earlier versions called it final. */
export const RAM_OLD_CONSEQUENCE = "Kokkuvõttev hinne on MH (mitte hinnatud).";

export function migrateSetup(s: Setup): Setup {
  if (s.schoolId === "ram" && s.rule.consequence === RAM_OLD_CONSEQUENCE) s.rule.consequence = "Hinne jääb MH-ks (mitte hinnatud), kuni õppenõukogu otsustab. Kui puudumised olid põhjendatud, võetakse MH tavaliselt maha, muidu võib tulla lisatöö või muu meede.";
  if (s.schoolId === "ram") countVaikuseTuba(s);
  if (s.schoolId === "ram" && !s.periodTimes) s.periodTimes = clone(RAM_PERIOD_TIMES);
  if (s.schoolId === "ram")
    for (const sub of s.subjects)
      if (sub.advisory === undefined && (sub.id === "muusika" || sub.id === "klassijuhataja-tund")) sub.advisory = true;
  return s;
}
