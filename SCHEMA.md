# Google Sheets 스키마 문서

Google Apps Script(`Asia/Seoul`, V8 런타임) 프로젝트에서 사용하는 스프레드시트 데이터 스키마 정의입니다.

## 1. 시트 기본 정보

| 항목 | 값 | 비고 |
| --- | --- | --- |
| **시트명** | `학생데이터` | `SpreadsheetApp.getActiveSpreadsheet().getSheetByName('학생데이터')` |
| **헤더 행** | `1행` | 컬럼명 고정 순서 (`A1:H1`) |
| **데이터 행** | `2행 ~` | 실제 레코드 시작 위치 |
| **컬럼 수** | `8` (`A` ~ `H` 열) | — |

---

## 2. 컬럼 정의 (`학생데이터`)

`sheet.getDataRange().getValues()` 호출 시 반환되는 2차원 배열의 행 인덱스(`0-based`)와 시트 열 번호(`1-based`)를 함께 표기합니다.

| 순서 (열) | 배열 인덱스 (`0-based`) | 컬럼명 | 설명 | 권장 데이터 타입 / 시트 서식 | 필수 / 제약조건 | 예시 |
| :---: | :---: | --- | --- | --- | --- | --- |
| 1 (`A`) | `0` | `student_id` | 고유번호 | 문자열 (`@` 텍스트 권장) | **필수**, PK (중복 불가) | `STU-2026001` |
| 2 (`B`) | `1` | `name` | 학생이름 | 문자열 | **필수** | `홍길동` |
| 3 (`C`) | `2` | `age` | 학생나이 | 정수 (`Number`, `0`) | 선택/필수 (양의 정수) | `24` |
| 4 (`D`) | `3` | `email` | 학생 이메일 | 문자열 (이메일 형식) | 선택/필수 | `hong@example.com` |
| 5 (`E`) | `4` | `phone` | 학생 핸드폰 번호 | 문자열 (`@` 텍스트 필수) | 선택/필수 | `010-1234-5678` |
| 6 (`F`) | `5` | `course` | 수강과정이름 | 문자열 | **필수** | `웹 개발 기초` |
| 7 (`G`) | `6` | `enrollment_date` | 가입날짜 | 날짜 (`Date` / `yyyy-MM-dd`) | **필수** | `2026-12-14` |
| 8 (`H`) | `7` | `status` | 상태 | 문자열 (열거형 3종) | **필수**, 허용 값 제한 | `재학` |

---

## 3. 상태(`status`) 허용 값 정의

`status` 컬럼은 아래 3가지 상태 값 중 하나만 사용합니다.

| 상태 값 | 설명 |
| --- | --- |
| `재학` | 현재 과정을 수강 중인 상태 |
| `수료` | 수강 과정을 정상적으로 완료한 상태 |
| `중도탈락` | 과정 완료 전 수강을 중단한 상태 |

---

## 4. Google Sheets 및 Apps Script 연동 참고사항

- **핸드폰 번호(`phone`) 및 고유번호(`student_id`) 서식**: Google Sheets는 `01012345678`이나 숫자형 ID를 숫자로 자동 변환하여 앞자리 `0`을 제거할 수 있습니다. 시트 해당 열의 표시 형식을 **일반 텍스트(`@`)**로 지정하거나, Apps Script에서 값을 기록할 때 `setNumberFormat('@')`를 적용하는 것을 권장합니다.
- **가입날짜(`enrollment_date`) 처리**: Apps Script에서 `getValues()`로 읽으면 `Date` 객체로 반환될 수 있으므로, 문자열 변환이 필요한 경우 프로젝트 타임존(`Asia/Seoul`) 기준으로 `Utilities.formatDate(date, Session.getScriptTimeZone(), 'yyyy-MM-dd')` 형태로 포맷팅하여 사용하세요.
- **데이터 유효성 검사(권장)**: `학생데이터` 시트의 `H2:H` 범위에 목록 조건(`재학, 수료, 중도탈락`)으로 데이터 유효성 검사를 설정하면 오타 입력을 방지할 수 있습니다.

### 헤더 순서 및 인덱스 매핑 예시 (Apps Script)

```javascript
const SHEET_NAME = '학생데이터';

const STUDENT_HEADERS = [
  'student_id',
  'name',
  'age',
  'email',
  'phone',
  'course',
  'enrollment_date',
  'status',
];

const STUDENT_STATUS = {
  ENROLLED: '재학',
  COMPLETED: '수료',
  DROPPED: '중도탈락',
};
```
