export interface IMenuOptionOData {
    materialName: string;
    groupId: string;
    substitutionNumber: string;
    optionGroupDescription: string;
    unitOfMeasure: string;
    quantity: string;
    optionDescription: string;
    optionId: string;
}

export interface IMenuItemOData {
    distChan: string;
    imgUrl: string;
    unitDesc: string;
    unitPrice: string;
    unit: string;
    materialCondition: string;
    materialDesc: string;
    materialName: string;
    category: string;
    disc: string;
    priceAfterDisc: string;
    listOption?: {
        results: IMenuOptionOData[];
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
    groupLabel: string;
    options: { key: string; label: string }[];
}