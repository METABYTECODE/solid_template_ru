import PinyinDict from './dict';

export class Pinyin {
	/** Преобразование китайского текста в пиньинь */
	static Convert(str: string) {
		var sPinyin = "";
		for (const val of str) {
			let p = PinyinDict[val];
			if (p != undefined) {
				sPinyin += p;
			} else {
				sPinyin += val;
			}
		}
		return sPinyin;
	}

	/** Получение первой буквы пиньиня китайского текста */
	static ConvertFirstChar(str: string) {
		var sFirst = "";
		for (const val of str) {
			let p = PinyinDict[val];
			if (p != undefined) {
				sFirst += p[0];
			} else {
				sFirst += val;
			}
		}
		return sFirst;
	}

	static test(reg: RegExp, ...strs: string[]) {
		return strs.some(str => {
			return reg.test(str) || reg.test(this.Convert(str)) || reg.test(this.ConvertFirstChar(str));
		});
	}
}