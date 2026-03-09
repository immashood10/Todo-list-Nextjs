type Props = {
  text: string
  completed?: boolean
  onDelete: () => void
  onToggle: () => void
}

export default function TodoItem({ text, completed = false, onDelete, onToggle }: Props) {
  return (
    <div className="flex items-center justify-between border p-2 mt-2 rounded">
      <span
        className={completed ? "line-through text-gray-500" : ""}
        onClick={onToggle}
        style={{ cursor: 'pointer' }}
      >
        {text}
      </span>

      <button onClick={onDelete} className="text-red-500">
        Delete
      </button>
    </div>
  )
}