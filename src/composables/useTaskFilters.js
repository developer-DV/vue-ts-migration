import { computed, ref } from 'vue'
import { PRIORITY_WEIGHT } from '@/constants/task'
import { isOverdue } from '@/utils/date'

const FAR_FUTURE = '9999-12-31'

const comparators = {
  createdAt: (a, b) => b.createdAt.localeCompare(a.createdAt),
  dueDate: (a, b) => (a.dueDate ?? FAR_FUTURE).localeCompare(b.dueDate ?? FAR_FUTURE),
  priority: (a, b) => PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority],
  title: (a, b) => a.title.localeCompare(b.title, 'ru'),
}

export function useTaskFilters(tasks) {
  const search = ref('')
  const priority = ref('all')
  const tag = ref('all')
  // 'all' | 'unassigned' | id пользователя
  const assignee = ref('all')
  const onlyOverdue = ref(false)
  const sortBy = ref('createdAt')

  function matches(task) {
    const query = search.value.trim().toLowerCase()
    if (
      query &&
      !task.title.toLowerCase().includes(query) &&
      !task.description.toLowerCase().includes(query)
    ) {
      return false
    }
    if (priority.value !== 'all' && task.priority !== priority.value) return false
    if (tag.value !== 'all' && !task.tags.includes(tag.value)) return false
    if (assignee.value === 'unassigned' && task.assigneeId !== null) return false
    if (typeof assignee.value === 'number' && task.assigneeId !== assignee.value) return false
    if (onlyOverdue.value && !isOverdue(task)) return false
    return true
  }

  const filteredTasks = computed(() => tasks.value.filter(matches).sort(comparators[sortBy.value]))

  const hasActiveFilters = computed(
    () =>
      search.value !== '' ||
      priority.value !== 'all' ||
      tag.value !== 'all' ||
      assignee.value !== 'all' ||
      onlyOverdue.value,
  )

  function resetFilters() {
    search.value = ''
    priority.value = 'all'
    tag.value = 'all'
    assignee.value = 'all'
    onlyOverdue.value = false
  }

  return {
    search,
    priority,
    tag,
    assignee,
    onlyOverdue,
    sortBy,
    filteredTasks,
    hasActiveFilters,
    resetFilters,
  }
}
