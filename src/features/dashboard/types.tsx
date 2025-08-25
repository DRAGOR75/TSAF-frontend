/** @format */

export interface AthleteDetails {
  slNo?: any;
  date: any;
  athleteId: any;
  totalGold?: string;
  totalSilver?: string;
  totalBronze?: string;
  id: any;
  competitionPoints: any;
  firstName?: string;
  lastName?: string;
  gender?: string;
  profileImg?: string;
  dob?: string;
  realAge?: number;
  nationalCategory?: string;
  competitionAge?: number;
  ifscCategory?: string;
  coaches?: string[];
  centre?: string;
  cometitionDate?: number;
  centreName: string;
  totalathletes: number;
  coachnames: string[];
  bouldering?: number;
  speedTime?: number;
  leadTime?: number;
  leadHold?: number;
  points?: string;
  academyClimbingAttendance: number;
  massageAttendance: number;
  physioAttendance: number;
  sAndCAttendance: number;
  attendance: number;
  sum_points: number;
  athleteName: string;
  coachNames?: string[];
  raCa?: number;
  totalMedals?: any;
  group?: string;
  bloodGroup?: string;
  league?: any;
  year?: any;
  isWining?: boolean;
  bronze: number;
  silver: number;
  gold: number;
  month: string;
  dateOfBirth: any;
  athleteGroup: string;
  pointValue: number;
  age: number;
  competitions: any;
}
export const formatText = (
  text: string | string[] | undefined
): string | string[] => {
  if (!text) return "-";

  const formatSingleText = (input: string): string => {
    return String(input)
      .replace(/_/g, " ") // Replace underscores with spaces
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ")
      .trim(); // Trim any leading/trailing whitespace
  };

  if (Array.isArray(text)) {
    return text.map(formatSingleText);
  }

  return formatSingleText(text);
};
export const getMonthName = (monthNumber: any): any => {
  const months: { [key: number]: any } = {
    0: "Jan",
    1: "Feb",
    2: "Mar",
    3: "Apr",
    4: "May",
    5: "June",
    6: "July",
    7: "Aug",
    8: "Sep",
    9: "Oct",
    10: "Nov",
    11: "Dec",
  };

  return months[monthNumber] || "Invalid Month";
};

export interface DashboardDetails {
  profileImg: any;
  tabValues: any;
  excelFile: any;
  id: any;
  leaderName?: string;
  firstName?: string;
  lastName?: string;
  sumPoints?: number;
  ifscCategory?: string;
  percentageOfMax?: number;
  competitionDate?: number;
  totalPoints?: number;
  month?: any;
  year?: number;
  coachName?: string;
  totalMedals?: any;
  filePath?: any;
  createdAt?: any;
  totalAttendance?: number;
  centreName?: string;
  totalAthletes?: string;
  centre?: string;
  points?: number;
  totalPoint?: number;
  percentage?: number;
  athleteName?: any;
  athlete_name?: string;
}
