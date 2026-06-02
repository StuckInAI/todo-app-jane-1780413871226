import { useTodos } from '@/hooks/useTodos';
import Header from '@/components/Header';
import AddTodoForm from '@/components/AddTodoForm';
import FilterBar from '@/components/FilterBar';
import TodoList from '@/components/TodoList';
import StatsBar from '@/components/StatsBar';

export default function TodoPage() {
  const todoState = useTodos();

  return (
    <div className="min-h-screen bg-[#13131f] py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <Header />
        <StatsBar
          activeCount={todoState.activeCount}
          completedCount={todoState.completedCount}
          total={todoState.todos.length}
        />
        <AddTodoForm onAdd={todoState.addTodo} />
        <FilterBar
          filter={todoState.filter}
          setFilter={todoState.setFilter}
          search={todoState.search}
          setSearch={todoState.setSearch}
          categories={todoState.categories}
          selectedCategory={todoState.selectedCategory}
          setSelectedCategory={todoState.setSelectedCategory}
          onClearCompleted={todoState.clearCompleted}
          completedCount={todoState.completedCount}
        />
        <TodoList
          todos={todoState.filteredTodos}
          onToggle={todoState.toggleTodo}
          onDelete={todoState.deleteTodo}
          onEdit={todoState.editTodo}
        />
      </div>
    </div>
  );
}
