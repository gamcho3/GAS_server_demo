const STUDENT_SHEET_NAME = "학생데이터";
const STUDENT_HEADERS = [
  "student_id",
  "name",
  "age",
  "email",
  "phone",
  "course",
  "enrollment_date",
  "status",
];

function doGet(e) {
  // 경로(/exec/posts)는 비로그인 호출 시 구글 로그인으로 리다이렉트되므로
  // 쿼리 파라미터로 구분한다: .../exec?path=posts
  const path = e.parameter && e.parameter.path;

  if (path === "posts") {
    return getPosts();
  }

  return HtmlService.createHtmlOutputFromFile("index");
}

function getPosts() {
  try {
    const sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName(STUDENT_SHEET_NAME);
    if (!sheet) {
      throw new Error("학생데이터 시트를 찾을 수 없습니다.");
    }

    const rows = sheet.getDataRange().getValues();
    const students = rows.slice(1).map((row) => {
      const student = {};
      STUDENT_HEADERS.forEach((header, index) => {
        student[header] = row[index];
      });
      return student;
    });

    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        count: students.length,
        data: students,
      }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    return ContentService.createTextOutput(
      JSON.stringify({
        success: false,
        error: message,
      }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    if (!e.postData.contents) {
      throw new Error("요청에 JSON 데이터가 없습니다.");
    }

    const student = JSON.parse(e.postData.contents);
    const sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName(STUDENT_SHEET_NAME);
    const row = STUDENT_HEADERS.map((header) => student[header]);

    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        message: "학생 정보가 저장되었습니다.",
      }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    return ContentService.createTextOutput(
      JSON.stringify({
        success: false,
        error: message,
      }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
