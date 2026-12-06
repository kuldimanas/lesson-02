import { useState } from "react";

type CourseDTO = {
  course_id: string;
  course_title: string;
  seats_available: number;
};

type Course = {
  id: string;
  title: string;
  seats: number;
  available: boolean;
};

function isCourseDTO(value: unknown): value is CourseDTO {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (
    !("course_id" in value) ||
    !("course_title" in value) ||
    !("seats_available" in value)
  ) {
    return false;
  }

  return (
    typeof value.course_id === "string" &&
    typeof value.course_title === "string" &&
    typeof value.seats_available === "number" &&
    Number.isInteger(value.seats_available) &&
    value.seats_available >= 0
  );
}

function toCourseModel(dto: CourseDTO): Course {
  return {
    id: dto.course_id,
    title: dto.course_title,
    seats: dto.seats_available,
    available: dto.seats_available > 0,
  };
}

function parseCourse(value: unknown): Course | null {
  if (!isCourseDTO(value)) {
    return null;
  }

  return toCourseModel(value);
}

const validDTOs: unknown[] = [
  {
    course_id: "react",
    course_title: "React-интерфейсы",
    seats_available: 0,
  },
  {
    course_id: "next",
    course_title: "Серверный rendering",
    seats_available: 8,
  },
];

const invalidDTOs: unknown[] = [
  {
    course_id: "broken",
    course_title: null,
    seats_available: "many",
  },
  {
    course_id: 12,
    course_title: "Неверный id",
    seats_available: -1,
  },
];

const courses: Course[] = validDTOs.flatMap((value) => {
  const course = parseCourse(value);
  return course === null ? [] : [course];
});

const invalidResults = invalidDTOs.map(parseCourse);

const exampleDTO: CourseDTO = {
  course_id: "typescript",
  course_title: "Типизация данных",
  seats_available: 8,
};

const firstModel = toCourseModel(exampleDTO);
const secondModel = toCourseModel(exampleDTO);

const areModelsEquivalent =
  firstModel.id === secondModel.id &&
  firstModel.title === secondModel.title &&
  firstModel.seats === secondModel.seats &&
  firstModel.available === secondModel.available;

export default function Task07() {
  const [showInvalid, setShowInvalid] = useState(false);

  return (
    <main style={styles.container}>
      <h1>DTO в модель интерфейса</h1>

      <section style={styles.section}>
        <h2>Корректные курсы</h2>

        {courses.map((course) => (
          <div key={course.id} style={styles.course}>
            <h3>{course.title}</h3>
            <p>ID: {course.id}</p>
            <p>Свободных мест: {course.seats}</p>
            <p>
              Доступность: {course.available ? "Доступен" : "Нет мест"}
            </p>
          </div>
        ))}
      </section>

      <section style={styles.section}>
        <h2>Проверка повреждённых данных</h2>

        <button onClick={() => setShowInvalid((previous) => !previous)}>
          {showInvalid ? "Скрыть результаты" : "Показать результаты"}
        </button>

        {showInvalid && (
          <ul>
            {invalidResults.map((result, index) => (
              <li key={index}>
                Запись {index + 1}:{" "}
                {result === null ? "Отклонена — неверный формат" : "Корректна"}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section style={styles.section}>
        <h2>Проверка повторного преобразования</h2>
        <p>
          Результаты эквивалентны: {areModelsEquivalent ? "Да" : "Нет"}
        </p>
        <p>Исходный DTO не изменён.</p>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  section: {
    marginTop: "20px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  course: {
    marginTop: "12px",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
  },
};
