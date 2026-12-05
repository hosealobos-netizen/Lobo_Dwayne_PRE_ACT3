import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  showProjects = true;

  projects = [
    { name: 'Personal CV Website', tech: 'Angular, TypeScript, CSS' },
    { name: 'Angular Basics Lab (PRE-LAB02)', tech: 'Angular, TypeScript' },
    { name: 'Portfolio Landing Page', tech: 'HTML and CSS' }
  ];

  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { tool: 'HTML5 and CSS3', level: 'Intermediate' },
    { tool: 'JavaScript and TypeScript', level: 'Intermediate' },
    { tool: 'Angular', level: 'Beginner' },
    { tool: 'Visual Studio Code, Git and GitHub', level: 'Intermediate' }
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }
}