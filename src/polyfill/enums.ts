/** Тип оплаты */
enum PayType {
	MONEY = 0,
	MOON = 100001,
	STAR = 100002,
	SHARD = 100003,
	COIN = 110001,
}

/** Состояние входа игрока */
enum PlayerLoginState {
	None,
	Success, // Вход успешен
	NoPermission, // Нет лицензии
	Banned // Забанен
}

/** Этап игры */
enum GameStage {
	None,
	GameStart, // Игра началась
	HeroSelection, // Выбор героя
	BeforeHeroSpawn, // До создания героя, используется для обработки перед созданием героя, чтобы избежать ошибок при создании
	PreGame, // Подготовка к игре
	GameInProgress, // Игра в процессе
	ChallengeTime, // Время испытания
	PostGame, // Завершение игры
	GameRestart, // Перезапуск игры
	HeroReselection, // Повторный выбор героя
	HookGame, // Режим ожидания
	FirstBattle, // Первая сюжетная битва
}
