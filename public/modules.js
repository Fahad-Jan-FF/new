window.CMS_MODULES = [
  {
    "id": "students",
    "name": "Students",
    "fields": [
      "admission_no",
      "first_name",
      "last_name",
      "gender",
      "date_of_birth",
      "phone",
      "email",
      "department",
      "program",
      "semester",
      "section",
      "admission_date",
      "status"
    ]
  },
  {
    "id": "teachers",
    "name": "Teachers",
    "fields": [
      "employee_no",
      "first_name",
      "last_name",
      "qualification",
      "specialization",
      "phone",
      "email",
      "department",
      "joining_date",
      "status"
    ]
  },
  {
    "id": "departments",
    "name": "Departments",
    "fields": [
      "name",
      "code",
      "hod_name",
      "description",
      "status"
    ]
  },
  {
    "id": "programs",
    "name": "Programs & Courses",
    "fields": [
      "name",
      "code",
      "department",
      "duration",
      "total_semesters",
      "description",
      "status"
    ]
  },
  {
    "id": "subjects",
    "name": "Subjects",
    "fields": [
      "name",
      "code",
      "program",
      "semester",
      "credit_hours",
      "teacher_name",
      "status"
    ]
  },
  {
    "id": "classes",
    "name": "Classes & Sections",
    "fields": [
      "name",
      "program",
      "semester",
      "section",
      "room",
      "capacity",
      "class_teacher",
      "status"
    ]
  },
  {
    "id": "admissions",
    "name": "Admissions",
    "fields": [
      "application_no",
      "applicant_name",
      "father_name",
      "phone",
      "email",
      "program",
      "applied_on",
      "decision",
      "remarks"
    ]
  },
  {
    "id": "attendance",
    "name": "Attendance",
    "fields": [
      "record_date",
      "student_id",
      "student_name",
      "class_name",
      "subject",
      "status",
      "marked_by"
    ]
  },
  {
    "id": "timetables",
    "name": "Timetable",
    "fields": [
      "day_name",
      "start_time",
      "end_time",
      "program",
      "semester",
      "section",
      "subject",
      "teacher",
      "room"
    ]
  },
  {
    "id": "exams",
    "name": "Examinations",
    "fields": [
      "exam_name",
      "exam_type",
      "program",
      "semester",
      "subject",
      "exam_date",
      "total_marks",
      "status"
    ]
  },
  {
    "id": "results",
    "name": "Results & Grades",
    "fields": [
      "student_id",
      "student_name",
      "subject",
      "exam_name",
      "obtained_marks",
      "total_marks",
      "grade",
      "remarks"
    ]
  },
  {
    "id": "assignments",
    "name": "Assignments",
    "fields": [
      "title",
      "subject",
      "teacher",
      "program",
      "due_date",
      "total_marks",
      "description",
      "status"
    ]
  },
  {
    "id": "fees",
    "name": "Fee Management",
    "fields": [
      "student_id",
      "student_name",
      "fee_month",
      "fee_type",
      "amount",
      "due_date",
      "paid_amount",
      "payment_status",
      "receipt_no"
    ]
  },
  {
    "id": "transactions",
    "name": "Accounts & Finance",
    "fields": [
      "transaction_date",
      "type",
      "category",
      "description",
      "amount",
      "payment_method",
      "reference_no"
    ]
  },
  {
    "id": "employees",
    "name": "HR & Employees",
    "fields": [
      "employee_no",
      "name",
      "designation",
      "department",
      "phone",
      "email",
      "joining_date",
      "employment_status"
    ]
  },
  {
    "id": "payroll",
    "name": "Payroll",
    "fields": [
      "employee_no",
      "employee_name",
      "pay_month",
      "basic_salary",
      "allowances",
      "deductions",
      "net_salary",
      "payment_status"
    ]
  },
  {
    "id": "leave_requests",
    "name": "Leave Management",
    "fields": [
      "employee_name",
      "leave_type",
      "from_date",
      "to_date",
      "reason",
      "approval_status"
    ]
  },
  {
    "id": "library_books",
    "name": "Library",
    "fields": [
      "accession_no",
      "title",
      "author",
      "publisher",
      "category",
      "isbn",
      "quantity",
      "available_quantity"
    ]
  },
  {
    "id": "library_loans",
    "name": "Library Loans",
    "fields": [
      "book_title",
      "borrower_name",
      "borrower_type",
      "issue_date",
      "due_date",
      "return_date",
      "fine",
      "status"
    ]
  },
  {
    "id": "vehicles",
    "name": "Transport",
    "fields": [
      "vehicle_no",
      "vehicle_type",
      "driver_name",
      "route_name",
      "capacity",
      "status"
    ]
  },
  {
    "id": "hostel_rooms",
    "name": "Hostel",
    "fields": [
      "hostel_name",
      "room_no",
      "capacity",
      "occupied",
      "monthly_fee",
      "status"
    ]
  },
  {
    "id": "inventory",
    "name": "Inventory & Assets",
    "fields": [
      "item_name",
      "category",
      "quantity",
      "unit",
      "purchase_date",
      "supplier",
      "location",
      "condition_status"
    ]
  },
  {
    "id": "notices",
    "name": "Notices & Announcements",
    "fields": [
      "title",
      "audience",
      "publish_date",
      "expiry_date",
      "message",
      "status"
    ]
  },
  {
    "id": "complaints",
    "name": "Complaints & Support",
    "fields": [
      "ticket_no",
      "submitted_by",
      "role",
      "category",
      "subject",
      "description",
      "priority",
      "status",
      "resolution"
    ]
  }
];
