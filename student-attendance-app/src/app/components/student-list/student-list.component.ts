import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  displayedColumns: string[] = ['fullName', 'email', 'isPresent', 'actions'];

  constructor(
    private studentService: StudentService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe({
      next: (data) => {
        this.students = data;
      },
      error: (error) => {
        console.error('Error loading students:', error);
        this.snackBar.open('Błąd podczas ładowania studentów', 'Zamknij', {
          duration: 3000
        });
      }
    });
  }

  togglePresence(student: Student): void {
    const updatedStudent = { ...student, isPresent: !student.isPresent };
    this.studentService.updateStudent(student.id!, updatedStudent).subscribe({
      next: () => {
        student.isPresent = !student.isPresent;
        this.snackBar.open('Status obecności zaktualizowany', 'Zamknij', {
          duration: 2000
        });
      },
      error: (error) => {
        console.error('Error updating presence:', error);
        this.snackBar.open('Błąd podczas aktualizacji', 'Zamknij', {
          duration: 3000
        });
      }
    });
  }

  editStudent(id: number): void {
    this.router.navigate(['/student-form', id]);
  }

  deleteStudent(id: number): void {
    if (confirm('Czy na pewno chcesz usunąć tego studenta?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.loadStudents();
          this.snackBar.open('Student usunięty', 'Zamknij', {
            duration: 2000
          });
        },
        error: (error) => {
          console.error('Error deleting student:', error);
          this.snackBar.open('Błąd podczas usuwania', 'Zamknij', {
            duration: 3000
          });
        }
      });
    }
  }

  addStudent(): void {
    this.router.navigate(['/student-form']);
  }
}
