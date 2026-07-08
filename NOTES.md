## Stage 0: Baseline (v12 style — your starting point)
Build a basic Todo app with:

- TodoModule (NgModule-based)
- TodoListComponent, TodoItemComponent, AddTodoComponent
- TodoService with a BehaviorSubject<Todo[]>
- *ngFor, *ngIf in templates
- @Input()/@Output() decorators
- A Reactive Form for adding todos
- HttpClientModule imported in AppModule, hitting a mock JSON API (e.g. jsonplaceholder or a local json-server)
- Class-based AuthGuard on a /todos route

This is your "before" snapshot. Commit it to git as stage-0-ngmodule.