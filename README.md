# Student Attendance Manager

Aplikacja zaliczeniowa - System zarządzania obecnością studentów

## Technologie

### Backend
- **ASP.NET 8 Web API**
- **Entity Framework Core 8**
- **SQLite** - baza danych
- **CRUD** - pełna obsługa operacji

### Frontend
- **Angular 17**
- **Angular Material** - estetyczny UI
- **Reactive Forms** - formularze z walidacją
- **HttpClient** - komunikacja z API

## Struktura Projektu

```
Nowy folder/
├── StudentAttendanceAPI/               # Backend ASP.NET
│   ├── Controllers/
│   │   └── StudentsController.cs       # Kontroler CRUD
│   ├── Data/
│   │   └── AppDbContext.cs             # Context EF Core
│   ├── Models/
│   │   └── Student.cs                  # Model Student
│   ├── Program.cs                      # Konfiguracja aplikacji + CORS
│   ├── appsettings.json                # Konfiguracja (SQLite connection)
│   ├── StudentAttendanceAPI.csproj     # Plik projektu
│   └── GlobalUsings.cs                 # Globalne importy
│
└── student-attendance-app/             # Frontend Angular
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── student-list/       # Komponent listy studentów
    │   │   │   │   ├── student-list.component.ts
    │   │   │   │   ├── student-list.component.html
    │   │   │   │   └── student-list.component.css
    │   │   │   └── student-form/       # Komponent formularza
    │   │   │       ├── student-form.component.ts
    │   │   │       ├── student-form.component.html
    │   │   │       └── student-form.component.css
    │   │   ├── models/
    │   │   │   └── student.model.ts    # Model Student
    │   │   ├── services/
    │   │   │   └── student.service.ts  # Serwis CRUD
    │   │   ├── app.component.ts        # Główny komponent
    │   │   ├── app.component.html
    │   │   ├── app.component.css
    │   │   ├── app.routes.ts           # Routing
    │   │   └── app.config.ts           # Konfiguracja aplikacji
    │   ├── environments/
    │   │   ├── environment.ts          # Konfiguracja dev (API URL)
    │   │   └── environment.prod.ts     # Konfiguracja prod
    │   ├── index.html                  # Strona główna
    │   ├── main.ts                     # Bootstrap aplikacji
    │   └── styles.css                  # Globalne style
    ├── angular.json                    # Konfiguracja Angular CLI
    ├── package.json                    # Zależności npm
    └── tsconfig.json                   # Konfiguracja TypeScript
```

## Model Danych

### Student
```csharp
public class Student
{
    public int Id { get; set; }
    public string FullName { get; set; }
    public string Email { get; set; }
    public bool IsPresent { get; set; }
}
```

## API Endpoints

### Studenci (StudentsController)
- **GET** `/api/students` - Pobierz wszystkich studentów
- **GET** `/api/students/{id}` - Pobierz studenta po ID
- **POST** `/api/students` - Dodaj nowego studenta
- **PUT** `/api/students/{id}` - Zaktualizuj studenta
- **DELETE** `/api/students/{id}` - Usuń studenta

## Funkcjonalności

### Backend
✅ Entity Framework Core z SQLite
✅ Pełen CRUD dla modelu Student
✅ CORS skonfigurowany dla Angulara
✅ Seed data (przykładowi studenci)
✅ Swagger dla dokumentacji API

### Frontend
✅ Angular Material UI
✅ Responsive design
✅ Student List - tabela z możliwością:
  - Podgląd listy studentów
  - Zmiana statusu obecności (checkbox)
  - Edycja studenta
  - Usuwanie studenta
✅ Student Form - formularz z:
  - Reaktywną walidacją
  - Tryb dodawania/edycji
  - Walidacja pól (required, email)
✅ Komunikaty (snackbar) o sukcesie/błędzie
✅ Routing między komponentami

## Instrukcja Uruchomienia

### Wymagania Wstępne
- **.NET 8 SDK** - [Pobierz tutaj](https://dotnet.microsoft.com/download/dotnet/8.0)
- **Node.js** (v18 lub nowszy) - [Pobierz tutaj](https://nodejs.org/)
- **Angular CLI** - zainstaluj globalnie: `npm install -g @angular/cli`

---

### BACKEND - ASP.NET Web API

#### Krok 1: Przejdź do folderu projektu
```powershell
cd "c:\Nowy folder\StudentAttendanceAPI"
```

#### Krok 2: Przywróć zależności NuGet
```powershell
dotnet restore
```

#### Krok 3: Dodaj i zastosuj migracje Entity Framework
```powershell
# Utwórz migrację początkową
dotnet ef migrations add InitialCreate

# Zaktualizuj bazę danych (utworzy plik StudentAttendance.db)
dotnet ef database update
```

> **Uwaga:** Jeśli `dotnet ef` nie jest zainstalowane, wykonaj:
> ```powershell
> dotnet tool install --global dotnet-ef
> ```

#### Krok 4: Uruchom aplikację
```powershell
dotnet run
```

Backend uruchomi się domyślnie na:
- **HTTPS:** `https://localhost:7165`
- **HTTP:** `http://localhost:5089`

Swagger UI dostępny pod: `https://localhost:7165/swagger`

---

### FRONTEND - Angular

#### Krok 1: Przejdź do folderu projektu Angular
```powershell
cd "c:\Nowy folder\student-attendance-app"
```

#### Krok 2: Zainstaluj zależności npm
```powershell
npm install
```

#### Krok 3: Sprawdź i zaktualizuj API URL (jeśli potrzeba)
Otwórz plik `src/environments/environment.ts` i upewnij się, że `apiUrl` wskazuje na backend:
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7165/api'  // Port z backendu
};
```

#### Krok 4: Uruchom aplikację Angular
```powershell
ng serve
```

Frontend uruchomi się pod adresem: `http://localhost:4200`

---

### TESTOWANIE APLIKACJI

1. **Otwórz przeglądarkę** i przejdź do `http://localhost:4200`

2. **Lista studentów:**
   - Zobaczysz tabelę z przykładowymi studentami (seed data)
   - Możesz zmienić status obecności klikając checkbox
   - Użyj przycisków "Edit" i "Delete"

3. **Dodawanie studenta:**
   - Kliknij "Dodaj Studenta"
   - Wypełnij formularz (walidacja sprawdza poprawność email i wymagane pola)
   - Kliknij "Dodaj"

4. **Edycja studenta:**
   - Kliknij ikonę edycji przy studencie
   - Zmień dane i kliknij "Zapisz"

5. **Usuwanie studenta:**
   - Kliknij ikonę kosza
   - Potwierdź usunięcie

---

## Rozwiązywanie Problemów

### Backend
**Problem:** `dotnet ef` nie rozpoznane
```powershell
dotnet tool install --global dotnet-ef
```

**Problem:** Port zajęty
- Zmień port w `Properties/launchSettings.json` lub zastopuj proces na porcie

**Problem:** CORS Error
- Upewnij się, że w `Program.cs` jest dodane `app.UseCors("AllowAngular")`
- Sprawdź czy Angular działa na `http://localhost:4200`

### Frontend
**Problem:** Module not found
```powershell
rm -rf node_modules
npm install
```

**Problem:** Cannot connect to API
- Sprawdź czy backend działa
- Zweryfikuj `apiUrl` w `environment.ts`
- Sprawdź certyfikat SSL (może być ostrzeżenie - zaakceptuj w przeglądarce)

**Problem:** Błędy kompilacji Angular
```powershell
# Wyczyść cache Angular CLI
ng cache clean
npm install
```

---

## Dodatkowe Komendy

### Backend
```powershell
# Build projektu
dotnet build

# Uruchom w trybie watch (auto-reload)
dotnet watch run

# Usuń bazę danych
Remove-Item StudentAttendance.db

# Usuń migracje
dotnet ef database drop
dotnet ef migrations remove
```

### Frontend
```powershell
# Build produkcyjny
ng build --configuration production

# Uruchom testy
ng test

# Sprawdź linting
ng lint
```

---

## Autor
Projekt zaliczeniowy - Student Attendance Manager

## Licencja
Projekt edukacyjny
