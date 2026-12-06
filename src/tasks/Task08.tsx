import { useState } from "react";

type Course = {
  id: string;
  title: string;
  category: "frontend" | "fullstack" | "quality";
  seats: number;
  version: number;
};

type ValidationError = {
  path: string;
  message: string;
};

type ValidationResult =
  | { success: true; data: Course[] }
  | { success: false; error: ValidationError };

function validateCourse(
  value: unknown,
  index: number
): ValidationError | null {
  const basePath = `[${index}]`;

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return {
      path: basePath,
      message: "Ожидался объект курса",
    };
  }

  if (!("id" in value)) {
    return {
      path: `${basePath}.id`,
      message: "Поле id отсутствует",
    };
  }

  if (typeof value.id !== "string" || value.id.trim() === "") {
    return {
      path: `${basePath}.id`,
      message: "id должен быть непустой строкой",
    };
  }

  if (!("title" in value)) {
    return {
      path: `${basePath}.title`,
      message: "Поле title отсутствует",
    };
  }

  if (typeof value.title !== "string" || value.title.trim() === "") {
    return {
      path: `${basePath}.title`,
      message: "title должен быть непустой строкой",
    };
  }

  if (!("category" in value)) {
    return {
      path: `${basePath}.category`,
      message: "Поле category отсутствует",
    };
  }

  if (
    value.category !== "frontend" &&
    value.category !== "fullstack" &&
    value.category !== "quality"
  ) {
    return {
      path: `${basePath}.category`,
      message: "Неизвестная категория курса",
    };
  }

  if (!("seats" in value)) {
    return {
      path: `${basePath}.seats`,
      message: "Поле seats отсутствует",
    };
  }

  if (
    typeof value.seats !== "number" ||
    !Number.isInteger(value.seats) ||
    value.seats < 0
  ) {
    return {
      path: `${basePath}.seats`,
      message: "seats должен быть целым числом не меньше 0",
    };
  }

  if (!("version" in value)) {
    return {
      path: `${basePath}.version`,
      message: "Поле version отсутствует",
    };
  }

  if (
    typeof value.version !== "number" ||
    !Number.isInteger(value.version) ||
    value.version < 1
  ) {
    return {
      path: `${basePath}.version`,
      message: "version должен быть целым числом не меньше 1",
    };
  }

  return null;
}

function validateCourses(value: unknown): ValidationResult {
  if (!Array.isArray(value)) {
    return {
      success: false,
      error: {
        path: "$",
        message: "Ожидался массив курсов",
      },
    };
  }

  for (let index = 0; index < value.length; index++) {
    const error = validateCourse(value[index], index);

    if (error !== null) {
      return {
        success: false,
        error,
      };
    }
  }

  const courses: Course[] = [];

  for (const item of value) {
    if (
      typeof item === "object" &&
      item !== null &&
      "id" in item &&
      "title" in item &&
      "category" in item &&
      "seats" in item &&
      "version" in item &&
      typeof item.id === "string" &&
      typeof item.title === "string" &&
      (item.category === "frontend" ||
        item.category === "fullstack" ||
        item.category === "quality") &&
      typeof item.seats === "number" &&
      typeof item.version === "number"
    ) {
      courses.push({
        id: item.id,
        title: item.title,
        category: item.category,
        seats: item.seats,
        version: item.version,
      });
    }
  }

  return {
    success: true,
    data: courses,
  };
}

const validJSON: unknown = [
  {
    id: "react",
    title: "React-интерфейсы",
    category: "frontend",
    seats: 12,
    version: 1,
  },
  {
    id: "typescript",
    title: "Типизация данных",
    category: "frontend",
    seats: 0,
    version: 1,
  },
  {
    id: "next",
    title: "Серверный rendering",
    category: "fullstack",
    seats: 8,
    version: 1,
  },
  {
    id: "testing",
    title: "Проверка поведения UI",
    category: "quality",
    seats: 5,
    version: 1,
  },
];

const invalidJSON: unknown = [
  {
    id: "broken",
    title: null,
    category: "frontend",
    seats: "many",
    version: 1,
  },
  {
    id: 12,
    title: "Неверный id",
    category: "quality",
    seats: -1,
    version: 0,
  },
];

const validResult = validateCourses(validJSON);
const invalidResult = validateCourses(invalidJSON);

export default function App() {
  const [showInvalid, setShowInvalid] = useState(false);

  return (
    <main style={styles.container}>
      <h1>Runtime-проверка внешних данных</h1>

      <section style={styles.section}>
        <h2>Проверка courses.json</h2>

        {validResult.success ? (
          <>
            <p style={styles.success}>
              Данные корректны. Курсов: {validResult.data.length}
            </p>

            {validResult.data.map((course) => (
              <div key={course.id} style={styles.course}>
                <strong>{course.title}</strong>
                <p>ID: {course.id}</p>
                <p>Категория: {course.category}</p>
                <p>Мест: {course.seats}</p>
                <p>Версия: {course.version}</p>
              </div>
            ))}
          </>
        ) : (
          <p style={styles.error}>
            {validResult.error.path}: {validResult.error.message}
          </p>
        )}
      </section>

      <section style={styles.section}>
        <h2>Проверка invalid-courses.json</h2>

        <button onClick={() => setShowInvalid((previous) => !previous)}>
          {showInvalid ? "Скрыть ошибку" : "Проверить повреждённые данные"}
        </button>

        {showInvalid && (
          <div style={styles.error}>
            {invalidResult.success ? (
              <p>Данные корректны</p>
            ) : (
              <>
                <p>Проверка не пройдена</p>
                <p>Путь: {invalidResult.error.path}</p>
                <p>Ошибка: {invalidResult.error.message}</p>
              </>
            )}
          </div>
        )}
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
  success: {
    color: "green",
  },
  error: {
    color: "crimson",
    marginTop: "12px",
  },
};
