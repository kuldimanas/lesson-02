import { useState } from "react";
import type {
  ChangeEvent,
  FormEvent,
  CSSProperties,
} from "react";

import validJson from "../courses.json";
import invalidJson from "../invalid-courses.json";

type CourseDTO = {
  id: string;
  title: string;
  category: "frontend" | "fullstack" | "quality";
  seats: number;
  version: number;
};

type Course = {
  id: string;
  title: string;
  category: "frontend" | "fullstack" | "quality";
  seats: number;
  version: number;
  available: boolean;
};

type ValidationError = {
  path: string;
  message: string;
};

type ValidationResult =
  | {
      success: true;
      data: Course[];
    }
  | {
      success: false;
      error: ValidationError;
    };

type CourseValidationResult =
  | {
      success: true;
      data: CourseDTO;
    }
  | {
      success: false;
      error: ValidationError;
    };

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isCategory(
  value: unknown
): value is CourseDTO["category"] {
  return (
    value === "frontend" ||
    value === "fullstack" ||
    value === "quality"
  );
}

function validateCourse(
  value: unknown,
  index: number
): CourseValidationResult {
  const basePath = `[${index}]`;

  if (!isRecord(value)) {
    return {
      success: false,
      error: {
        path: basePath,
        message: "Ожидался объект курса",
      },
    };
  }

  if (
    typeof value.id !== "string" ||
    value.id.trim() === ""
  ) {
    return {
      success: false,
      error: {
        path: `${basePath}.id`,
        message: "id должен быть непустой строкой",
      },
    };
  }

  if (
    typeof value.title !== "string" ||
    value.title.trim() === ""
  ) {
    return {
      success: false,
      error: {
        path: `${basePath}.title`,
        message: "title должен быть непустой строкой",
      },
    };
  }

  if (!isCategory(value.category)) {
    return {
      success: false,
      error: {
        path: `${basePath}.category`,
        message: "Недопустимая категория курса",
      },
    };
  }

  if (
    typeof value.seats !== "number" ||
    !Number.isInteger(value.seats) ||
    value.seats < 0
  ) {
    return {
      success: false,
      error: {
        path: `${basePath}.seats`,
        message: "seats должен быть целым числом от 0",
      },
    };
  }

  if (
    typeof value.version !== "number" ||
    !Number.isInteger(value.version) ||
    value.version < 1
  ) {
    return {
      success: false,
      error: {
        path: `${basePath}.version`,
        message: "version должен быть целым числом от 1",
      },
    };
  }

  return {
    success: true,
    data: {
      id: value.id,
      title: value.title.trim(),
      category: value.category,
      seats: value.seats,
      version: value.version,
    },
  };
}

function toCourseModel(dto: CourseDTO): Course {
  return {
    id: dto.id,
    title: dto.title,
    category: dto.category,
    seats: dto.seats,
    version: dto.version,
    available: dto.seats > 0,
  };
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

  const items: unknown[] = value;
  const dtoList: CourseDTO[] = [];

  for (let index = 0; index < items.length; index++) {
    const result = validateCourse(items[index], index);

    if (!result.success) {
      return {
        success: false,
        error: result.error,
      };
    }

    dtoList.push(result.data);
  }

  const courses = dtoList.map(toCourseModel);

  return {
    success: true,
    data: courses,
  };
}


const validFixture: unknown = validJson;
const invalidFixture: unknown = invalidJson;
const emptyFixture: unknown = [];

// ---------- Form types ----------

type CourseDraft = {
  title: string;
  seats: string;
};

type FormErrors = {
  title?: string;
  seats?: string;
};

type CourseEditorProps = {
  course: Course;
  onSave: (updatedCourse: Course) => void;
};

function CourseEditor({
  course,
  onSave,
}: CourseEditorProps) {
  const [draft, setDraft] = useState<CourseDraft>({
    title: course.title,
    seats: String(course.seats),
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");

  function handleTitleChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    setDraft((previous) => ({
      ...previous,
      title: event.target.value,
    }));
    setMessage("");
  }

  function handleSeatsChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    setDraft((previous) => ({
      ...previous,
      seats: event.target.value,
    }));
    setMessage("");
  }

  function handleCancel() {
    setDraft({
      title: course.title,
      seats: String(course.seats),
    });

    setErrors({});
    setMessage("Изменения отменены");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: FormErrors = {};
    const title = draft.title.trim();

    if (title.length < 1 || title.length > 80) {
      newErrors.title =
        "Название должно содержать от 1 до 80 символов";
    }

    const seatsText = draft.seats.trim();
    const seats = Number(seatsText);

    if (
      seatsText === "" ||
      !Number.isInteger(seats) ||
      seats < 0
    ) {
      newErrors.seats =
        "Количество мест должно быть целым числом от 0";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setMessage("Исправьте ошибки в форме");
      return;
    }

    const updatedCourse: Course = {
      ...course,
      title,
      seats,
      available: seats > 0,
    };

    onSave(updatedCourse);

    setDraft({
      title: updatedCourse.title,
      seats: String(updatedCourse.seats),
    });

    setErrors({});
    setMessage("Изменения сохранены");
  }

  return (
    <section>
      <h2>Редактирование курса</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div style={styles.field}>
          <label htmlFor="course-title">
            Название
          </label>

          <input
            id="course-title"
            value={draft.title}
            onChange={handleTitleChange}
          />

          {errors.title && (
            <p style={styles.error}>{errors.title}</p>
          )}
        </div>

        <div style={styles.field}>
          <label htmlFor="course-seats">
            Количество мест
          </label>

          <input
            id="course-seats"
            inputMode="numeric"
            value={draft.seats}
            onChange={handleSeatsChange}
          />

          {errors.seats && (
            <p style={styles.error}>{errors.seats}</p>
          )}
        </div>

        <button type="submit">Сохранить</button>

        <button type="button" onClick={handleCancel}>
          Отмена
        </button>
      </form>

      {message && <p>{message}</p>}
    </section>
  );
}

function Task10() {
  const [result, setResult] = useState<ValidationResult>(
    () => validateCourses(validFixture)
  );

  const [selectedId, setSelectedId] = useState<string | null>(
    "react"
  );

  function loadFixture(fixture: unknown) {
    const nextResult = validateCourses(fixture);

    setResult(nextResult);

    if (nextResult.success) {
      setSelectedId(nextResult.data[0]?.id ?? null);
    } else {
      setSelectedId(null);
    }
  }

  function handleSave(updatedCourse: Course) {
    setResult((previous) => {
      if (!previous.success) {
        return previous;
      }

      return {
        success: true,
        data: previous.data.map((course) =>
          course.id === updatedCourse.id
            ? updatedCourse
            : course
        ),
      };
    });
  }

  const selectedCourse = result.success
    ? result.data.find((course) => course.id === selectedId)
    : undefined;

  return (
    <main style={styles.container}>
      <h1>Типизированный dashboard курсов</h1>

      <div style={styles.buttons}>
        <button onClick={() => loadFixture(validFixture)}>
          Корректные данные
        </button>

        <button onClick={() => loadFixture(emptyFixture)}>
          Пустой набор
        </button>

        <button onClick={() => loadFixture(invalidFixture)}>
          Повреждённые данные
        </button>
      </div>

      {!result.success ? (
        <section style={styles.errorBlock}>
          <h2>Ошибка загрузки данных</h2>
          <p>
            Путь: <strong>{result.error.path}</strong>
          </p>
          <p>{result.error.message}</p>
        </section>
      ) : result.data.length === 0 ? (
        <p>Курсы не найдены. Список пуст.</p>
      ) : (
        <>
          <h2>Список курсов</h2>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.cell}>Название</th>
                <th style={styles.cell}>Категория</th>
                <th style={styles.cell}>Места</th>
                <th style={styles.cell}>Доступность</th>
                <th style={styles.cell}>Действие</th>
              </tr>
            </thead>

            <tbody>
              {result.data.map((course) => (
                <tr key={course.id}>
                  <td style={styles.cell}>{course.title}</td>
                  <td style={styles.cell}>{course.category}</td>
                  <td style={styles.cell}>{course.seats}</td>
                  <td style={styles.cell}>
                    {course.available ? "Есть места" : "Нет мест"}
                  </td>
                  <td style={styles.cell}>
                    <button
                      onClick={() => setSelectedId(course.id)}
                    >
                      Редактировать
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {selectedCourse ? (
            <CourseEditor
              key={selectedCourse.id}
              course={selectedCourse}
              onSave={handleSave}
            />
          ) : (
            <p>Выберите курс для редактирования.</p>
          )}
        </>
      )}
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  container: {
    maxWidth: "900px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  buttons: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "20px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "14px",
  },
  error: {
    color: "red",
    margin: "0",
  },
  errorBlock: {
    border: "1px solid red",
    padding: "12px",
    marginTop: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "24px",
  },
  cell: {
    border: "1px solid #ccc",
    padding: "8px",
    textAlign: "left",
  },
};

export default Task10;