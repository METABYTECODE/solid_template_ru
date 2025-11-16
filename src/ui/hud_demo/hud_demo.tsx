import { render } from '@bigciba/solid-panorama-runtime';
import { createSignal, onCleanup, onMount, Show } from 'solid-js';
import { useNetTable } from 'solid-panorama-all-in-jsx/events.macro';
import { DemoButton, DemoSelectionButton, DemoTextEntry, DemoToggle, EOM_DebugTool, EOM_DebugTool_Category, EOM_DebugTool_TextPicker, EOM_UnitInfo } from '../../components/EOMDesign/other/EOM_DebugTool/EOM_DebugTool';
import { EOM_DebugTool_AbilityPicker } from './picker/ability_picker';
import { EOM_DebugTool_ItemPicker } from './picker/item_picker';

function Demo() {
	const demoSetting = useNetTable("common", "demo_settings");
	const setting = useNetTable("common", "settings");
	const CompileTooltip = () => {
		const list = KeyValues.TooltipList ?? [];
		list.forEach((item: string) => {
			console.log("CompileTooltip: ", item);
			ShowCustomTooltip($.GetContextPanel(), item, {});
		});
	};
	/** Получение списка способностей героя */
	const getAbilityList = () => {
		let abilities: string[] = [];
		for (const sAbilityName in KeyValues.AbilitiesKv) {
			if (sAbilityName != "Version") {
				const tAbilityData = KeyValues.AbilitiesKv[sAbilityName];

				if (typeof (tAbilityData) != "object") continue;
				if (tAbilityData.AbilityType && tAbilityData.AbilityType == "DOTA_ABILITY_TYPE_ATTRIBUTES") continue;

				abilities.push(sAbilityName);
			}
		}
		return abilities;
	};
	/** Получение списка предметов */
	const getItemList = () => {
		let items = [];
		for (const itemName in KeyValues.ItemsKv) {
			if (itemName != "Version") {
				const itemData = KeyValues.ItemsKv[itemName];
				if (typeof (itemData) != "object") continue;
				if (itemData.ItemRecipe && Number(itemData.ItemRecipe) == 1) continue;

				items.push(itemName);
			}
		}

		items.sort();
		return items;
	};
	const getItemToggleList = () => {
		let itemToggleList: Table = {};
		for (const itemName in KeyValues.ItemsKv) {
			if (itemName != "Version") {
				const itemData = KeyValues.ItemsKv[itemName];
				if (typeof (itemData) != "object") continue;
				if (itemData.ItemRecipe && Number(itemData.ItemRecipe) == 1) continue;
				if (itemData.CustomItemType == undefined) continue;
				itemToggleList[itemData.CustomItemType] = GetLocalization(`#CustomItemType_${itemData.CustomItemType}`);
			}
		}

		return itemToggleList;
	};
	const itemFilter = (toggleType: string, itemName: string) => {
		if (toggleType == "") return true;
		return toggleType == KeyValues.ItemsKv[itemName]?.CustomItemType;
	};
	const getAbilityToggleList = () => {
		let itemToggleList: Table = {};
		for (const itemName in KeyValues.AbilitiesKv) {
			if (itemName != "Version") {
				const itemData = KeyValues.AbilitiesKv[itemName];
				if (typeof (itemData) != "object") continue;
				if (itemData.CustomAbilityType == undefined) continue;
				itemToggleList[itemData.CustomAbilityType] = GetLocalization(`#CustomAbilityType_${itemData.CustomAbilityType}`);
			}
		}
		itemToggleList["OTHER"] = "Другое";
		return itemToggleList;
	};
	const abilityFilter = (toggleType: string, itemName: string) => {
		if (toggleType == "") return true;
		return toggleType == (KeyValues.AbilitiesKv[itemName].CustomAbilityType ?? "OTHER");
	};
	/** Получение списка способностей героя */
	// const getAbilityUpgradeList = () => {
	// 	let list = new Set([...Object.keys(KeyValues.AbilityUpgradesKv), ...Object.keys(KeyValues.ItemUpgradesKv)]);
	// 	return Array.from(list);
	// };
	// const getAbilityUpgradeToggleList = () => {
	// 	let itemToggleList: Table = {};
	// 	for (const itemName in KeyValues.AbilityUpgradesKv) {
	// 		if (itemName != "Version") {
	// 			const itemData = KeyValues.AbilityUpgradesKv[itemName];
	// 			if (typeof (itemData) != "object") continue;
	// 			if (itemData.tag == undefined) continue;
	// 			itemToggleList[itemData.tag] = GetLocalization(`#AbilityUpgradeType_${itemData.tag}`);
	// 		}
	// 	}
	// 	for (const itemName in KeyValues.ItemUpgradesKv) {
	// 		if (itemName != "Version") {
	// 			const itemData = KeyValues.ItemUpgradesKv[itemName];
	// 			if (typeof (itemData) != "object") continue;
	// 			if (itemData.tag == undefined) continue;
	// 			itemToggleList[itemData.tag] = GetLocalization(`#AbilityUpgradeType_${itemData.tag}`);
	// 		}
	// 	}
	// 	itemToggleList["OTHER"] = "Другое";
	// 	return itemToggleList;
	// };
	// const abilityUpgradeFilter = (toggleType: string, itemName: string) => {
	// 	if (toggleType == "") return true;
	// 	return toggleType == (KeyValues.AbilityUpgradesKv[itemName]?.tag ?? KeyValues.ItemUpgradesKv[itemName]?.tag ?? "OTHER");
	// };
	const getUnitList = () => {
		let units: string[] = [];
		for (const sUnitName in KeyValues.UnitsKv) {
			if (sUnitName != "Version") {
				const tAbilityData = KeyValues.UnitsKv[sUnitName];

				if (typeof (tAbilityData) != "object") continue;

				units.push(sUnitName);
			}
		}
		return units;
	};
	const getUnitToggleList = () => {
		let unitToggleList: Table = {};
		for (const itemName in KeyValues.UnitsKv) {
			if (itemName != "Version") {
				const itemData = KeyValues.UnitsKv[itemName];
				if (typeof (itemData) != "object") continue;
				if (itemData.Filter == undefined) continue;
				unitToggleList[itemData.Filter] = itemData.Filter;
			}
		}
		unitToggleList["OTHER"] = "Другое";
		return unitToggleList;
	};
	const unitFilter = (toggleType: string, itemName: string) => {
		if (toggleType == "") return true;
		return toggleType == (KeyValues.UnitsKv[itemName].Filter ?? "OTHER");
	};

	/** Получение списка героев */
	const getCommonHeroList = () => {
		return Object.keys(KeyValues.HeroesKv);
	};

	const [abilityList, setAbilityList] = createSignal(getAbilityList());
	const [itemList, setItemList] = createSignal(getItemList());
	const [unitList, setUnitList] = createSignal(getUnitList());
	const [commonHeroList, setCommonHeroList] = createSignal(getCommonHeroList());
	// const [abilityUpgradeList, setAbilityUpgradeList] = createSignal(getAbilityUpgradeList());


	useClientSideEvent("RefreshDebugToolData", () => {
		setAbilityList([]);
		setItemList([]);
		setUnitList([]);
		setCommonHeroList([]);
		setAbilityList(getAbilityList());
		setItemList(getItemList());
		setUnitList(getUnitList());
		setCommonHeroList(getCommonHeroList());
		// setAbilityUpgradeList(getAbilityUpgradeList());
	});

	onMount(() => {
		const eventIdList: GameEventListenerID[] = [];
		onCleanup(() => {
			eventIdList.forEach(id => GameEvents.Unsubscribe(id));
		});
	});

	return (
		<Show when={true}>
			<EOM_DebugTool direction="left" tabList={["Обычные", "Сервер"]} containerElement={
				<>
					<EOM_DebugTool_AbilityPicker title="Добавить способность" eventName="AddAbility" itemNames={abilityList()} toggleList={getAbilityToggleList()} filterFunc={abilityFilter} />
					<EOM_DebugTool_ItemPicker title="Добавить предмет" eventName="AddItem" itemNames={itemList()} toggleList={getItemToggleList()} filterFunc={itemFilter} />
					<EOM_DebugTool_TextPicker title="Создать союзника" eventName="CreateAlly" itemNames={unitList()} toggleList={getUnitToggleList()} filterFunc={unitFilter} />
					<EOM_DebugTool_TextPicker title="Создать врага" eventName="CreateEnemy" itemNames={unitList()} toggleList={getUnitToggleList()} filterFunc={unitFilter} />
					<EOM_DebugTool_TextPicker title="Сменить героя" eventName="ChangeHero" itemNames={commonHeroList()} />
					{/* <EOM_DebugTool_TextPicker title="添加技能升级" eventName="AddAbilityUpgrade" itemNames={abilityUpgradeList()} toggleList={getAbilityUpgradeToggleList()} filterFunc={abilityUpgradeFilter} /> */}
					<EOM_UnitInfo />
				</>
			}>
				{/* Обычные */}
				<EOM_DebugTool_Category tabIndex={0} title="Игра" >
					<DemoTextEntry eventName="ChangeHostTimescale" text="Скорость хоста" />
					<DemoButton eventName="Standby" text="Тестовая кнопка" />
				</EOM_DebugTool_Category>
				<EOM_DebugTool_Category tabIndex={0} title="Способности и предметы" >
					<DemoSelectionButton eventName="AddAbility" text="Добавить способность" />
					<DemoSelectionButton eventName="AddItem" text="Добавить предмет" />
					<DemoSelectionButton eventName="AddAbilityUpgrade" text="Добавить улучшение" />
					<DemoButton eventName="RemoveGroundItemsPressed" text="Удалить предметы на земле" />
				</EOM_DebugTool_Category>
				<EOM_DebugTool_Category tabIndex={0} title="Герой" >
					<DemoButton eventName="Refresh" text="Обновить состояние" />
					<DemoToggle eventName="FreeSpells" text="Бесплатные способности" selected={demoSetting()?.free_spells == 1} />
					<DemoTextEntry eventName="LevelUp" text="Уровень" />
					<DemoSelectionButton eventName="ChangeHero" text="Сменить героя" />
				</EOM_DebugTool_Category>
				<EOM_DebugTool_Category tabIndex={0} title="Юниты" >
					<DemoButton eventName="DummyTarget" text="Создать манекен" />
					<DemoButton eventName="RemoveSpawnedUnits" text="Удалить юнитов" />
					<DemoSelectionButton eventName="CreateAlly" text="Создать союзника" />
					<DemoSelectionButton eventName="CreateEnemy" text="Создать врага" />
					<DemoButton eventName="ControlUnit" text="Переключить управление" />
					<DemoSelectionButton eventName="EOM_UnitInfo" text="Информация о юните" />
				</EOM_DebugTool_Category>

				{/* Сервер */}
				<EOM_DebugTool_Category tabIndex={1} title="Данные" >
					<DemoButton eventName="Login" text="Переподключиться" />
				</EOM_DebugTool_Category>



				<EOM_DebugTool_Category title="Другое" >
					<DemoButton eventName="ReloadKeyValue" color="CyanButton" text="Перезагрузить KV" />
					<DemoButton eventName="ReloadScript" color="GreenButton" text="Перезагрузить скрипты" />
					<DemoButton eventName="CompileTooltip" text="Скомпилировать Popups" onactivate={() => CompileTooltip()} />
					<DemoButton eventName="Restart" color="RedButton" text="Перезапустить игру" />
				</EOM_DebugTool_Category>
			</EOM_DebugTool>
		</Show>
	);
}

render(() => <Demo />, $.GetContextPanel());