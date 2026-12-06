import { useState } from "react";
import coursesData  from "../courses.json";

type Course = {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
};

type CoursePreview = Pick<Course, "id" | "title">;

type CourseEdit = Partial<Pick<Course, "title" | "seats">>;

function applyEdit(course: Course, edit: CourseEdit): Course {
  return {
    ...course,
    ...edit,
  };
}

// function checkEditTypes(course: Course): void {
//   // Разрешено: изменить название
//   const titleEdit: CourseEdit = {
//     title: "Новый курс",
//   };

//   // Разрешено: изменить количество мест
//   const seatsEdit: CourseEdit = {
//     seats: 10,
//   };

//   // Разрешено: изменить оба поля
//   const fullEdit: CourseEdit = {
//     title: "React и TypeScript",
//     seats: 15,
//   };

//   // Проверяем применение изменений
//   applyEdit(course, titleEdit);
//   applyEdit(course, seatsEdit);
//   applyEdit(course, fullEdit);

//   // Запрещено: изменение id
//   // @ts-expect-error: id нельзя редактировать
//   const invalidIdEdit: CourseEdit = { id: "new-id" };

//   // Запрещено: изменение version
//   // @ts-expect-error: version нельзя редактировать
//   const invalidVersionEdit: CourseEdit = { version: 2 };

//   // Запрещено: изменение category
//   // @ts-expect-error: category нельзя редактировать
//   const invalidCategoryEdit: CourseEdit = { category: "quality" };

//   // Используем переменные, чтобы примеры оставались частью проверки
//   void invalidIdEdit;
//   void invalidVersionEdit;
//   void invalidCategoryEdit;
// }

const initialCourses: Course[] = coursesData;

export default function Task06() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  function handleEdit(courseId: string): void {
    setCourses((previousCourses) =>
      previousCourses.map((course) => {
        if (course.id !== courseId) {
          return course;
        }

        return applyEdit(course, {
          title: course.title + " (обновлён)",
          seats: course.seats + 1,
        });
      })
    );
  }

  return (
    <main style={styles.container}>
      <h1>Utility types и разрешённое изменение</h1>

      <h2>Предпросмотр курсов</h2>

      {courses.map((course) => {
        const preview: CoursePreview = {
          id: course.id,
          title: course.title,
        };

        return (
          <section key={preview.id} style={styles.course}>
            <h3>{preview.title}</h3>

            <p>ID: {preview.id}</p>
            <p>Категория: {course.category}</p>
            <p>Свободные места: {course.seats}</p>
            <p>Версия: {course.version}</p>

            <button onClick={() => handleEdit(course.id)}>
              Изменить название и места
            </button>
          </section>
        );
      })}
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
  course: {
    marginTop: "15px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
};
