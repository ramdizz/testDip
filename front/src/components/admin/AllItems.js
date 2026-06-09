import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../auth/AuthContext"

function Allitems() {
	const [itemList, setItemList] = useState([])
	const navigate = useNavigate()
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState(null)
	const { isAuthenticated, isAdmin, user } = useAuth()
	useEffect(() => {
		const fetchItems = async () => {
			try {
				const res = await fetch("http://localhost:5000/admin/getItems", {
					method: "GET",
					credentials: "include",
					headers: {
						"Content-Type": "application/json",
					},
				})

				if (res.status === 401 || res.status === 403) {
					setError("Not authorized")
					navigate("/", { replace: true })
					return
				}

				if (!res.ok) {
					throw new Error(`HTTP error! status: ${res.status}`)
				}

				const data = await res.json()
				setItemList(Array.isArray(data) ? data : [])
			} catch (error) {
				console.error("Error fetching items:", error)
				setError(error.message)
				navigate("/", { replace: true })
			} finally {
				setLoading(false)
			}
		}
		if (isAuthenticated && isAdmin) {
			fetchItems()
		} else {
			console.log("Not authenticated or not admin")
			navigate("/", { replace: true })
		}
	}, [navigate, isAuthenticated, isAdmin])

	if (loading) {
		return <div>Загрузка...</div>
	}
	if (error) {
		return <div>Ошибка: {error}</div>
	}

	return (
		<div className='mt-1'>
			<h3 className='my-3'>Все товары</h3>

			<div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-10 '>
				{itemList?.map(item => (
					<a
						href={`/admin/update-item/${item?._id}`}
						key={item._id}>
						<div className='flex flex-col border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all h-full'>
							<img
								src={`http://localhost:5000/images/${item.coverImage}`}
								alt={item.title}
								className='w-full h-[300px] object-cover rounded-lg'
							/>

							<h6 className='my-3 min-h-[20px] line-clamp-2'>{item?.title}</h6>

							<span className='text-gray-400'>{item?.author}</span>

							<strong className='text-[#F86D72] mt-2'>
								{item?.price.toFixed(0)} ₽
							</strong>
						</div>
					</a>
				))}
			</div>
		</div>
	)
}

export default Allitems
