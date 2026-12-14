type StudentStatus = '재학' | '수료' | '중도탈락';

interface StudentRecord {
  student_id: string;
  name: string;
  age: number | '';
  email: string;
  phone: string;
  course: string;
  enrollment_date: Date | string;
  status: StudentStatus;
}

const STUDENT_SHEET_NAME = '학생데이터' as const;

const STUDENT_HEADERS = [
  'student_id',
  'name',
  'age',
  'email',
  'phone',
  'course',
  'enrollment_date',
  'status',
] as const;

const STUDENT_STATUS = {
  ENROLLED: '재학',
  COMPLETED: '수료',
  DROPPED: '중도탈락',
} as const satisfies Record<string, StudentStatus>;
