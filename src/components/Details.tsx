import { useState, useEffect, type JSX } from 'react'
import type { Info, UserDetails } from '../types'

interface DetailsProps {
	info: Info | null;
}

export default function Details({ info }: DetailsProps): JSX.Element {
  const [userInfo, setUserInfo] = useState<UserDetails | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		// Если ничего не выбрано — сбрасываем состояние, ничего не грузим
		if (!info) {
			setUserInfo(null);
			setError('');
			setIsLoading(false);
			return;
		}

		let ignore = false;

		const loadInfoUser = async () => {
			setIsLoading(true);
			setError('');
			setUserInfo(null);

			try {
				const base = import.meta.env.VITE_USER_INFO;
				if (!base) throw new Error('VITE_USER_INFO не задан');

				const url = `${base}${info.id}.json`;

				const response = await fetch(url);
				if (!response.ok) {
					throw new Error(`HTTPInfo ${response.status}: ${response.statusText}`)
				}

				const data: UserDetails = await response.json();
				if (!ignore) setUserInfo(data);
			} catch (e) {
				if (!ignore) {
					setError(e instanceof Error ? e.message : 'Не удалось загрузить информацию о пользователе');
				}
			} finally {
				if (!ignore) setIsLoading(false);
			}
		};

		loadInfoUser();

		return () => {
			ignore = true;
		}
	}, [info?.id])

	// Пустое окно, пока пользователь не выбран
	if (!info) return <div className="info" />;

	if (isLoading) return <p>Загрузка информации о пользователе...</p>;
	if (error) return <p className="error">Ошибка: {error}</p>;
	if (!userInfo) return <div className="info" />;

	return (
		<div className="details">			
			<img 
				src={`${userInfo.avatar}?u=${userInfo.id}`} 
				alt={userInfo.name} 
			/>
			<h3>{userInfo.name}</h3>
			<p><b>City:</b> {userInfo.details.city}</p>
			<p><b>Company:</b> {userInfo.details.company}</p>
			<p><b>Position:</b> {userInfo.details.position}</p>
		</div>
	)
}