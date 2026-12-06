import { useState } from "react";

type Course = {
  id: string;
  title: string;
  category: "frontend" | "fullstack" | "quality";
  seats: number;
  version: number;
};

const initialCourse: Course = {
  id: "react",
  title: "React-интерфейсы",
  category: "frontend",
  seats: 12,
  version: 1,
};

export default function Task02() {
  const [course, setCourse] = useState<Course>(initialCourse);

  const [title, setTitle] = useState<string>(course.title);
  const [seats, setSeats] = useState<string>(
    String(course.seats)
  );

  const [error, setError] = useState<string>("");

  function handleTitleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setTitle(event.target.value);
    setError("");
  }

  function handleSeatsChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setSeats(event.target.value);
    setError("");
  }

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (title.trim() === "") {
      setError("Название курса не должно быть пустым.");
      return;
    }

    if (seats.trim() === "") {
      setError("Количество мест не должно быть пустым.");
      return;
    }

    const seatsNumber = Number(seats);

    if (
      !Number.isInteger(seatsNumber) ||
      seatsNumber < 0
    ) {
      setError("Введите целое число от 0 и выше.");
      return;
    }

    setCourse((previousCourse) => ({
      ...previousCourse,
      title: title.trim(),
      seats: seatsNumber,
    }));

    setError("Курс успешно обновлён!");
  }

  return (
    <main style={styles.container}>
      <h1>Редактирование курса</h1>

      <section style={styles.card}>
        <h2>Текущий курс</h2>

        <p>Название: {course.title}</p>
        <p>Категория: {course.category}</p>
        <p>Свободных мест: {course.seats}</p>
        <p>Версия: {course.version}</p>
      </section>

      <form onSubmit={handleSubmit} style={styles.card}>
        <h2>Изменить курс</h2>

        <label>
          Название курса:
          <input
            style={styles.input}
            type="text"
            value={title}
            onChange={handleTitleChange}
          />
        </label>

        <label>
          Количество свободных мест:
          <input
            style={styles.input}
            type="number"
            value={seats}
            onChange={handleSeatsChange}
          />
        </label>

        <button type="submit">
          Сохранить изменения
        </button>

        {error !== "" && (
          <p
            style={{
              color: error === "Курс успешно обновлён!" ? "green" : "red",
            }}
          >
            {error}
          </p>
        )}
      </form>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "600px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "20px",
  },
  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "10px",
    marginTop: "8px",
    marginBottom: "16px",
  },
};
