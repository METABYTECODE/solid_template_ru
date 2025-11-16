/** NetData */
/** Используется для приема данных */
GameUI.CustomUIConfig().NET_DATA_STREAM = GameUI.CustomUIConfig().NET_DATA_STREAM ?? {};
/** Используется для записи шагов сегментации */
GameUI.CustomUIConfig().NET_DATA_STREAM_STEP = GameUI.CustomUIConfig().NET_DATA_STREAM_STEP ?? {};
/** Используется для записи данных в процессе передачи, предотвращает повторные запросы */
GameUI.CustomUIConfig().NET_DATA_STREAM_KEY = GameUI.CustomUIConfig().NET_DATA_STREAM_KEY ?? {};
/** Кэш UI, уменьшает повторные запросы */
GameUI.CustomUIConfig().NET_DATA_CACHE = GameUI.CustomUIConfig().NET_DATA_CACHE ?? {};
/** Записывает uniqueID уже удаленных запросов */
GameUI.CustomUIConfig().NET_DATA_DELETED_ID = GameUI.CustomUIConfig().NET_DATA_DELETED_ID ?? {};
/** Глобальные данные клиента */
GameUI.CustomUIConfig().CLIENT_GLOBAL_DATA = GameUI.CustomUIConfig().CLIENT_GLOBAL_DATA ?? {};
// $.Msg("NetData init");

if (GameUI.CustomUIConfig().NET_DATA_LISTENER != undefined) {
	GameEvents.Unsubscribe(GameUI.CustomUIConfig().NET_DATA_LISTENER);
}
var safeParse = function (str) {
	try {
		return JSON.parse(str);
	} catch (error) {
		error.message += '\n\tparams={str:' + str.length + '}';
		return null;
	}
};
/** net_data фронтенд */
var NETDATA_SPECIAL_RECONSTRUCT = {};
/** NetData */
GameUI.CustomUIConfig().NET_DATA_LISTENER = GameEvents.Subscribe("net_data_stream", (data) => {
	if (data.deleted) {
		delete GameUI.CustomUIConfig().NET_DATA_STREAM[data.id];
		delete GameUI.CustomUIConfig().NET_DATA_STREAM_STEP[data.id];
		if (GameUI.CustomUIConfig().NET_DATA_DELETED_ID[data.id] != undefined) {
			$.CancelScheduled(GameUI.CustomUIConfig().NET_DATA_DELETED_ID[data.id]);
		}
		GameUI.CustomUIConfig().NET_DATA_DELETED_ID[data.id] = $.Schedule(10, () => {
			delete GameUI.CustomUIConfig().NET_DATA_DELETED_ID[data.id];
		});
	} else {
		if (GameUI.CustomUIConfig().NET_DATA_DELETED_ID[data.id] != undefined) {
			return;
		}
		if (GameUI.CustomUIConfig().NET_DATA_STREAM[data.id] == undefined) {
			GameUI.CustomUIConfig().NET_DATA_STREAM[data.id] = [];
			GameUI.CustomUIConfig().NET_DATA_STREAM_STEP[data.id] = 0;
		}
		if (data.done == 1) {
			GameUI.CustomUIConfig().NET_DATA_STREAM_STEP[data.id] = data.step + 1;
		}
		GameUI.CustomUIConfig().NET_DATA_STREAM[data.id][data.step] = data.data;
		if (GameUI.CustomUIConfig().NET_DATA_STREAM_STEP[data.id] > 0 && GameUI.CustomUIConfig().NET_DATA_STREAM[data.id].length == GameUI.CustomUIConfig().NET_DATA_STREAM_STEP[data.id]) {
			let f = false;
			for (let i = 0; i < GameUI.CustomUIConfig().NET_DATA_STREAM[data.id].length; i++) {
				if (!(typeof (GameUI.CustomUIConfig().NET_DATA_STREAM[data.id][i]) == "string" && GameUI.CustomUIConfig().NET_DATA_STREAM[data.id][i].length > 0)) {
					f = true;
				}
			}
			if (!f) {
				let result = safeParse(GameUI.CustomUIConfig().NET_DATA_STREAM[data.id].join(''));
				if (result !== null) {
					if (typeof NETDATA_SPECIAL_RECONSTRUCT[data.key] == "function") {
						result = NETDATA_SPECIAL_RECONSTRUCT[data.key](result);
					}
					GameUI.CustomUIConfig().NET_DATA_CACHE[data.key + data.bindPlayerID] ??= {}
					// $.Msg("netdata"," ", data.key," ", data.override)
					GameUI.CustomUIConfig().NET_DATA_CACHE[data.key + data.bindPlayerID] = data.override == 1? result: ServiceTableOverride(GameUI.CustomUIConfig().NET_DATA_CACHE[data.key + data.bindPlayerID], result);
					GameEvents.SendEventClientSide("custom_net_data_changed_client", { key: data.key, PlayerID: data.bindPlayerID });
				}
				delete GameUI.CustomUIConfig().NET_DATA_STREAM[data.id];
				delete GameUI.CustomUIConfig().NET_DATA_STREAM_STEP[data.id];
				delete GameUI.CustomUIConfig().NET_DATA_STREAM_KEY[data.key + data.bindPlayerID];
			}
		}
	}
});

function ServiceTableOverride(mainTable, table) {
	for (const k in table) {
		const v = table[k];
		if (typeof v == "object") {
			if (typeof mainTable[k] == "object") {
				mainTable[k] = ServiceTableOverride(mainTable[k], v);
			} else {
				mainTable[k] = ServiceTableOverride({}, v);
			}
		} else {
			if (v == "nil") {
				delete mainTable[k];
			} else {
				mainTable[k] = v;
			}
		}
	}
	return mainTable;
}