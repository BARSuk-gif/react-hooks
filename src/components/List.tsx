import { useState, useEffect, type JSX } from 'react'

interface User {
	id: number;
	name: string;
}

interface ListProps {
	selectedId: number | null;
	onSelect: (user: User) => void;
}

export default function List({ onSelect, selectedId }: ListProps): JSX.Element {
  const [users, setUsers] = useState<User[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		let ignore = false;   // флаг для защиты от setState после размотирования

		const loadUsers = async () => {
			setIsLoading(true);
			setError('');

			try {
				const url = import.meta.env.VITE_USERS_URL;
				if (!url) throw new Error('VITE_USERS_URL не задан');

				const response = await fetch(url);
				if (!response.ok) {
					throw new Error(`HTTP ${response.status}: ${response.statusText}`);
				}

				const data: User[] = await response.json();
				if (!ignore) setUsers(data);
			} catch (e) {
				if (!ignore) {
					setError(e instanceof Error ? e.message : 'Не удалось загрузить список');
				}				
			} finally {
				if (!ignore) setIsLoading(false);
			}
		}
		loadUsers();

		return () => {
			ignore = true;
		}
	}, []);

	if (isLoading) return <p>Загрузка списка...</p>
	if (error) return <p className="error">Ошибка: {error}</p>

	return (
		<ul className="list">
			{users.map(user => <li 
				key={user.id} 
				onClick={() => {
					onSelect(user)
				}}
				className={user.id === selectedId ? "user_active" : "user"}
			>
				{user.name}
			</li>)}
		</ul>
	)
}