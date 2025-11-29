import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent implements OnInit {
  studentForm: FormGroup;
  isEditMode = false;
  studentId?: number;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.studentForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      isPresent: [false]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.studentId = +params['id'];
        this.loadStudent(this.studentId);
      }
    });
  }

  loadStudent(id: number): void {
    this.studentService.getStudent(id).subscribe({
      next: (student) => {
        this.studentForm.patchValue({
          fullName: student.fullName,
          email: student.email,
          isPresent: student.isPresent
        });
      },
      error: (error) => {
        console.error('Error loading student:', error);
        this.snackBar.open('Błąd podczas ładowania danych studenta', 'Zamknij', {
          duration: 3000
        });
      }
    });
  }

  onSubmit(): void {
    if (this.studentForm.valid) {
      const student: Student = this.studentForm.value;

      if (this.isEditMode && this.studentId) {
        student.id = this.studentId;
        this.studentService.updateStudent(this.studentId, student).subscribe({
          next: () => {
            this.snackBar.open('Student zaktualizowany pomyślnie', 'Zamknij', {
              duration: 2000
            });
            this.router.navigate(['/']);
          },
          error: (error) => {
            console.error('Error updating student:', error);
            this.snackBar.open('Błąd podczas aktualizacji studenta', 'Zamknij', {
              duration: 3000
            });
          }
        });
      } else {
        this.studentService.addStudent(student).subscribe({
          next: () => {
            this.snackBar.open('Student dodany pomyślnie', 'Zamknij', {
              duration: 2000
            });
            this.router.navigate(['/']);
          },
          error: (error) => {
            console.error('Error adding student:', error);
            this.snackBar.open('Błąd podczas dodawania studenta', 'Zamknij', {
              duration: 3000
            });
          }
        });
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }

  get fullName() {
    return this.studentForm.get('fullName');
  }

  get email() {
    return this.studentForm.get('email');
  }
}
