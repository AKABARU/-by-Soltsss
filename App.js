const { createApp } = Vue;

createApp({
  data() {
    return {
      // Поля ввода формы
      inputTitle: '',
      inputPriority: 2, // По умолчанию средний приоритет
      
      // Список задач, перенесённый из .vue версии
      tasks: [
        { id: 1, title: 'Сдать финальный проект по Vue', priority: 3, isCompleted: false },
        { id: 2, title: 'Купить продукты на неделю', priority: 1, isCompleted: true },
        { id: 3, title: 'Повторить адаптивную сетку Bootstrap', priority: 2, isCompleted: false },
        { id: 4, title: 'Убраться на рабочем столе', priority: 1, isCompleted: false },
        { id: 5, title: 'Посмотреть обучающий вебинар', priority: 2, isCompleted: false }
      ]
    }
  },
  computed: {
    // Вычисляемое свойство для автоматического подсчета общего числа задач
    totalTasks() {
      return this.tasks.length;
    }
  },
  methods: {
    // Добавление новой задачи в список
    addNewTask() {
      if (!this.inputTitle.trim()) return;
      
      this.tasks.push({
        id: Date.now(),
        title: this.inputTitle,
        priority: this.inputPriority,
        isCompleted: false
      });

      // Сброс полей формы к исходному состоянию
      this.inputTitle = '';
      this.inputPriority = 2;
    },
    
    // Удаление задачи из массива по её уникальному ID
    deleteTaskById(id) {
      this.tasks = this.tasks.filter(t => t.id !== id);
    },
    
    // Возвращает нужные классы Bootstrap для плашек в зависимости от приоритета
    getBadgeColor(priority) {
      if (priority === 3) return 'bg-danger';
      if (priority === 2) return 'bg-warning text-dark';
      return 'bg-info text-dark';
    }
  }
}).mount('#app');