import { useState } from "react";

type Course = {
  id: string;
  title: string;
  category: "frontend" | "fullstack" | "quality";
  seats: number;
  version: number;
};

type CourseDraft = {
  title: string;
  seats: string;
};

type FormErrors = {
  title?: string;
  seats?: string;
};

const initialCourse: Course = {
  id: "react",
  title: "React-интерфейсы",
  category: "frontend",
  seats: 12,
  version: 1,
};

function Task09() {
  const [course, setCourse] = useState<Course>(initialCourse);

  const [draft, setDraft] = useState<CourseDraft>({
    title: initialCourse.title,
    seats: String(initialCourse.seats),
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");

  function handleTitleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setDraft((previous) => ({
      ...previous,
      title: event.target.value,
    }));

    setMessage("");
  }

  function handleSeatsChange(
    event: React.ChangeEvent<HTMLInputElement>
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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: FormErrors = {};

    const trimmedTitle = draft.title.trim();

    if (trimmedTitle.length < 1 || trimmedTitle.length > 80) {
      newErrors.title =
        "Название должно содержать от 1 до 80 символов";
    }

    const trimmedSeats = draft.seats.trim();
    const seatsNumber = Number(trimmedSeats);

    if (
      trimmedSeats === "" ||
      !Number.isInteger(seatsNumber) ||
      seatsNumber < 0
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
      title: trimmedTitle,
      seats: seatsNumber,
    };

    setCourse(updatedCourse);

    setDraft({
      title: updatedCourse.title,
      seats: String(updatedCourse.seats),
    });

    setErrors({});
    setMessage("Изменения успешно сохранены");
  }

  return (
    <main style={styles.container}>
      <h1>Редактирование курса</h1>

      <p>
        Текущий курс: <strong>{course.title}</strong>
      </p>

      <p>Мест: {course.seats}</p>

      <form onSubmit={handleSubmit} noValidate>
        <div style={styles.field}>
          <label htmlFor="title">Название курса</label>

          <input
            id="title"
            type="text"
            value={draft.title}
            onChange={handleTitleChange}
          />

          {errors.title && (
            <p style={styles.error}>{errors.title}</p>
          )}
        </div>

        <div style={styles.field}>
          <label htmlFor="seats">Количество мест</label>

          <input
            id="seats"
            type="text"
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

      <hr />

      <h2>Текущая модель Course</h2>

      <pre>{JSON.stringify(course, null, 2)}</pre>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "500px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "16px",
  },
  error: {
    color: "red",
    margin: "0",
    fontSize: "14px",
  },
};

export default Task09;
