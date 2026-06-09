import React, { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

function UpdateItem() {
	const { id } = useParams()
	const navigate = useNavigate()
	const [item, setItem] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		fetch(`http://localhost:5000/items/${id}`)
			.then(res => res.json())
			.then(data => {
				setItem(data)
				setLoading(false)
			})

			.catch(err => {
				console.error("Error fetching item:", err)
				setLoading(false)
			})
	}, [id])

	const handleUpdate = async () => {
		try {
			const res = await fetch(`http://localhost:5000/items/updateItem/${id}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(item),
			})

			const data = await res.json()
			alert(data.message)
			navigate("/admin")
		} catch (error) {
			console.error("Ошибка в обновление товара:", error)
		}
	}

	const handleChange = e => {
		const { name, value } = e.target
		setItem(prev => ({ ...prev, [name]: value }))
	}

	const handleDelete = async () => {
		if (!window.confirm("Вы действительно хотите удалить товар?")) return
		try {
			const res = await fetch(`http://localhost:5000/items/deleteItem/${id}`, {
				method: "DELETE",
			})

			const data = await res.json()
			alert(data.message)
			navigate("/admin")
		} catch (error) {
			console.error("Error deleting item:", error)
		}
	}
	if (loading) return <p className='mt-44'>Загрузка...</p>

	return (
		<div className='max-w-lg mx-auto mt-10 p-6 bg-white shadow rounded'>
			<h3 className='mb-5'>Обновление товара</h3>

			<input
				className='border p-2 w-full mb-3'
				type='text'
				name='title'
				value={item.title || ""}
				onChange={handleChange}
				placeholder='Название'
			/>

			<input
				className='border p-2 w-full mb-3'
				type='text'
				name='author'
				value={item.author || ""}
				onChange={handleChange}
				placeholder='Производитель'
			/>

			<textarea
				className='border p-2 w-full mb-3'
				name='description'
				value={item.description || ""}
				onChange={handleChange}
				placeholder='Описание'
			/>

			<input
				className='border p-2 w-full mb-3'
				type='number'
				name='price'
				value={item.price || ""}
				onChange={handleChange}
				placeholder='Цена'
			/>

			<input
				className='border p-2 w-full mb-3'
				type='number'
				name='price'
				value={item.stock || ""}
				onChange={handleChange}
				placeholder='Остаток'
			/>

			<div className='flex justify-between mt-4'>
				<button onClick={handleUpdate}>Обновить</button>

				<button
					className='!bg-red-600'
					onClick={handleDelete}>
					Удалить
				</button>
			</div>
		</div>
	)
}

export default UpdateItem
