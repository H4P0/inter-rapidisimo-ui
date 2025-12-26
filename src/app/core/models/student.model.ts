export interface Subject {
  id: number;
  name: string;
  credits: number;
  professorId: number;
}

export interface StudentRegistration {
  fullName: string;
  email: string;
  selectedSubjectIds: number[];
}
