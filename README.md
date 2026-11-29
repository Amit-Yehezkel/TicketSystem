# &rlm;TicketSystem – מערכת לניהול קריאות שירות

## סקירה כללית

מערכת Full-Stack לניהול קריאות שירות, הכוללת ממשק משתמש בעברית, REST API ומסד נתונים מקומי מסוג SQLite.

### יכולות המערכת

- פתיחה, הצגה ומחיקה של קריאות שירות.
- עדכון סטטוס ישירות מתוך הטבלה.
- חיפוש לפי כותרת וסינון לפי סטטוס ודחיפות.
- הרחבת שורה להצגת תיאור הבעיה.
- ולידציה, חיווי טעינה והודעות שגיאה.
- עדכון התצוגה ללא צורך ברענון ידני.

## מסך ניהול קריאות שירות

![מסך ניהול קריאות שירות](docs/screenshots/tickets.png)

## פתיחת קריאת שירות חדשה

![פתיחת קריאת שירות חדשה](docs/screenshots/create-ticket.png)

## טכנולוגיות

| Backend               | Frontend   |
| --------------------- | ---------- |
| C# / .NET 10          | React      |
| ASP.NET Core Web API  | JavaScript |
| Entity Framework Core | Vite       |
| SQLite                | HTML / CSS |
| Swagger UI            | Fetch API  |

## ארכיטקטורת המערכת

```mermaid
flowchart TD
    A["React Frontend"]
    B["TicketsController"]
    C["TicketService"]
    D["AppDbContext / EF Core"]
    E[("SQLite Database")]

    A <-->|HTTP / JSON| B
    B --> C
    C --> D
    D <--> E
```

צד השרת מחולק ל-Controllers, Services, DTOs, Models ו-Data, תוך שימוש ב-Dependency Injection והפרדה בין הלוגיקה העסקית לניהול בקשות HTTP.

צד הלקוח מחולק לקומפוננטות, עמודים ושכבת תקשורת מול ה-API.

סינון לפי סטטוס ודחיפות מתבצע בצד השרת, וחיפוש לפי כותרת מתבצע בצד הלקוח.

## דרישות מקדימות

- &rlm;.NET SDK 10.0.404 או גרסת .NET 10 תואמת חדשה יותר.
- &rlm;Node.js 24.15.0.
- &rlm;npm 11.12.1.

אין צורך בהתקנה נפרדת של שרת מסד נתונים.

## התקנה והפעלה

### 1. הורדת הפרויקט

```bash
git clone https://github.com/Amit-Yehezkel/TicketSystem.git
cd TicketSystem
```

### 2. הפעלת צד השרת

מתוך התיקייה הראשית:

```bash
dotnet tool restore
dotnet restore backend/TicketSystem.Api.csproj
dotnet ef database update --project backend/TicketSystem.Api.csproj
dotnet run --project backend/TicketSystem.Api.csproj --launch-profile http
```

מסד הנתונים נוצר באמצעות Migrations ואינו מכיל קריאות בהפעלה הראשונה.

יש להשאיר את השרת פעיל.

### 3. הפעלת צד הלקוח

בטרמינל נוסף, מתוך התיקייה הראשית:

```bash
cd frontend
npm ci
```

יצירת קובץ משתני סביבה:

macOS / Linux:

```bash
cp .env.example .env.local
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

הפעלת הממשק:

```bash
npm run dev
```

### כתובות המערכת

| רכיב     | כתובת                                    |
| -------- | ---------------------------------------- |
| Frontend | http://localhost:5173                    |
| Backend  | http://localhost:5292                    |
| Swagger  | http://localhost:5292/swagger/index.html |

יש לוודא שהפורטים 5173 ו-5292 פנויים.

## תיעוד API

| Method | Endpoint                 | תיאור        | תגובה מוצלחת |
| ------ | ------------------------ | ------------ | ------------ |
| GET    | /api/tickets             | שליפת קריאות | 200          |
| POST   | /api/tickets             | פתיחת קריאה  | 201          |
| PATCH  | /api/tickets/{id}/status | עדכון סטטוס  | 200          |
| DELETE | /api/tickets/{id}        | מחיקת קריאה  | 204          |

ניתן לסנן קריאות באמצעות Query Parameters:

```http
GET /api/tickets?status=Open&priority=High
```

## בדיקות

ניתן לבדוק את פעולות ה-API באמצעות Swagger UI או הקובץ `backend/TicketSystem.Api.http`.

בדיקות צד הלקוח:

```bash
npm run lint
npm run build
```
