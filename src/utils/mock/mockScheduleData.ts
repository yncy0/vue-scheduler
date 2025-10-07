interface MockSchedule {
  id: string;
  timestamp: string;
  roomName: string;
  subjectName: string;
  subjectCode: string;
  day: string;
  startAt: string;
  endAt: string;
  color?: string;
}

export const mockScheduleData: MockSchedule[] = [
  {
    id: "0",
    timestamp: "",
    roomName: "ROOM-A 1",
    subjectName: "COMP-PROG",
    subjectCode: "IT-101",
    day: "Monday",
    startAt: "07:00",
    endAt: "12:00",
  },
  {
    id: "1",
    timestamp: "",
    roomName: "ROOM-A 2",
    subjectName: "COMP-PROG",
    subjectCode: "IT-102",
    day: "Tuesday",
    startAt: "08:00",
    endAt: "13:00",
  },
  {
    id: "2",
    timestamp: "",
    roomName: "ROOM-A 3",
    subjectName: "COMP-PROG",
    subjectCode: "IT-103",
    day: "Wednesday",
    startAt: "09:00",
    endAt: "14:00",
  },
  {
    id: "3",
    timestamp: "",
    roomName: "ROOM-A 4",
    subjectName: "COMP-PROG",
    subjectCode: "IT-104",
    day: "Thursday",
    startAt: "10:00",
    endAt: "15:00",
  },
  {
    id: "4",
    timestamp: "",
    roomName: "ROOM-A 5",
    subjectName: "COMP-PROG",
    subjectCode: "IT-105",
    day: "Friday",
    startAt: "11:00",
    endAt: "16:00",
  },
  {
    id: "5",
    timestamp: "",
    roomName: "ROOM-A 6",
    subjectName: "COMP-PROG",
    subjectCode: "IT-106",
    day: "Saturday",
    startAt: "12:00",
    endAt: "17:00",
  },
];
