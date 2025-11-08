import { useEffect, useState, type FormEvent } from 'react';
import styles from "./home.module.scss"
import { Button, Input } from 'reactstrap'

export type Todo = {
    id: string;
    task: string;
    completed: false;
}
const Home = () => {
    const [tab, setTab] = useState(1)
    const [task, setTask] = useState("")
    const [todo, setTodo] = useState<Todo[]>([])
    const [completedTodo, setCompletedTodo] = useState([])

    useEffect(() => {
        document.getElementById("task-input")?.focus();
    }, [])
    const handleTab = (id: number) => {
        setTab(id)

    }
    const handleSubmit = (e: FormEvent<HTMLElement>) => {
        e.preventDefault();
        handleAddTodo(task)
        setTask("")
    }
    const handleAddTodo = (task: string) => {
        // setTodo((p) => {
        //     const newTodo: Todo[] = [
        //         ...p,
        //         {
        //             id: Math.random().toString(),
        //             task: task,
        //             completed: false,
        //         },
        //     ]
        //     return newTodo
        // })
        const arr: Todo[] = [];
        const obj = {
            id: (Math.random() * 100).toString(),
            task: task,
            completed: false,
        }
        arr.push(...todo, obj);
        setTodo(arr);
        sessionStorage.setItem("Todos", JSON.stringify(arr));
        document.getElementById("task-input")?.focus();
    }
    const handleRemoveTask = (id: string) => {
        const arr = todo.filter(v => v.id !== id && v.completed === true);
        setTodo(arr);
    }
    const handleMoveTaskToComplete = (id) => {
        const arr = todo.filter(v => v.id !== id)
        setTodo(arr)
        const arr1 = todo.filter(v => v.id === id)
        setCompletedTodo(arr1)
        // sessionStorage.setItem("Todos", JSON.stringify(arr));
    }
    const handleCompleteTask = (id: string) => {
        // const comp = todo.map(v => v.id === id)
        setTodo((p) => p.map(v => v.id === id ? {
            ...v,
            completed: !v.completed
        } : v));
        setTimeout(() => handleMoveTaskToComplete(id), 700)
    }


    return (
        <div className='mt-5 w-100 flex-box flex-col align-items-center'>
            <div className={styles.tasks_tab}>
                <span className='pointer' onClick={() => handleTab(1)}>Active ({todo.length})</span>
                <span className='pointer'>|</span>
                <span className='pointer' onClick={() => handleTab(2)}>Completed ({completedTodo.length})
                    {/* <span className={`flex-box ${styles.complete_value}`}>({todo.length})</span> */}
                </span>
            </div>
            {
                tab === 1 &&
                <>
                    <form className='w-50' onSubmit={handleSubmit}>
                        <div className='flex-box w-100 gap-3'>
                            <Input type='text' placeholder='Enter todo' value={task} onChange={(e) => setTask(e.target.value)} id='task-input' />
                            <Button className='w-25 btn btn-info'>Add Todo</Button>
                        </div>
                    </form>
                    {
                        todo?.map(v => (
                            <div className={`flex-box ${styles.task_list}`}>
                                <Input type='checkbox' onChange={() => handleCompleteTask(v.id)} />
                                <span className={`${v.completed ? styles.task_done : ""}`}>{v.task}</span>
                                <Button className='btn btn-danger' onClick={() => handleRemoveTask(v.id)}>Remove</Button>
                            </div>
                        ))
                    }
                </>
            }
            {
                tab === 2 && (
                    completedTodo?.map(v => (
                        <div className={`flex-box ${styles.task_list}`}>
                            <Input type='checkbox' checked onChange={() => handleCompleteTask(v.id)} />
                            <span className={`${styles.task_done }`}>{v.task}</span>
                            <Button className='btn btn-danger' onClick={() => handleRemoveTask(v.id)}>Move To Active</Button>
                        </div>
                    ))

                )
            }

        </div >
    )
}

export default Home
