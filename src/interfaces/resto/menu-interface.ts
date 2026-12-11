export interface IMenuOptionOData {
    materialName: string;
    groupId: string;
    groupDesc: string;
    optionDesc: string;
    optionId: string;
    price: string;
}

export interface ICategoryOData {
    category: string
}

export interface IMenuItemOData {
    distChan: string;
    materialName: string;
    materialDesc: string;
    materialGroup: string;
    materialCondition: string;
    unitPrice: string;
    unit: string;
    unitDesc: string;
    imgUrl: string;
    price: string;
    listOption?: { results: IMenuOptionOData[] }
    listCategory?: {
        results: ICategoryOData[];
    };
}

export interface IResponseMenu {
    d: { results: IMenuItemOData[] };
}

export interface IResponseMenuOption {
    d: { results: IMenuOptionOData[] };
}

export interface IOptionGroup {
    groupId: string;
    groupDesc?: string;
    options: { key: string; label: string; price: number | null }[];
}