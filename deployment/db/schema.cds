namespace database;

using { managed } from '@sap/cds/common';


entity orderHeader : managed {
    key hid : UUID @(title : '{i18n>hid}');
    totalPrice : Decimal(9,2) @(title : '{i18n>totalPrice}');
    discount : Decimal(6,2) @(title : '{i18n>discount}');
    status : String @(title : '{i18n>status}') enum { Pending; Confirmed; Assigned; InProcess; Delivered };
    deliveryDate : Date @(title : '{i18n>deliveryDate}');
    to_orderitems : Composition of many orderItems on to_orderitems.to_orderHeader = $self;
}

entity orderItems : managed {
    key oiid : UUID @(title : '{i18n>oiid}');
    name : String(54) @(title : '{i18n>name}');
    price : Decimal(8,2) @(title : '{i18n>price}');
    quantity : Integer @(title : '{i18n>quantity}');
    @UI.IsImageURL
    imageURL : LargeString @(title : '{i18n>imageURL}');
    to_orderHeader : Association to one orderHeader;
}