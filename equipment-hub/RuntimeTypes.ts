// ---------------- Type Definitions which can be imported from ./RuntimeTypes -------------------------
export interface TableRegistrations extends BaseTableRegistrations {
    "eh_equipment": eh_equipment,
}
export interface EnumRegistrations extends BaseEnumRegistrations {
    "eh_equipment-eh_equipment_status": eh_equipment_eh_equipment_status,
    "eh_equipment-statecode": eh_equipment_statecode,
    "eh_equipment-statuscode": eh_equipment_statuscode,
}
export type eh_equipment = TableRow<{
    // Primary Key Column
    readonly eh_equipmentid: string,
    readonly createdbyname: string,
    readonly createdbyyominame: string,
    readonly createdonbehalfbyname: string,
    readonly createdonbehalfbyyominame: string,
    eh_equipment_location: string,
    eh_equipment_model: string,
    eh_equipment_name: string,
    eh_equipment_notes: string,
    eh_equipment_purchasedate: Date,
    eh_equipment_serialnumber: string,
    eh_equipment_status: eh_equipment_eh_equipment_status,
    readonly modifiedbyname: string,
    readonly modifiedbyyominame: string,
    readonly modifiedonbehalfbyname: string,
    readonly modifiedonbehalfbyyominame: string,
    readonly owningbusinessunitname: string,
    statecode: eh_equipment_statecode,
    statuscode: eh_equipment_statuscode,
}>

const enum eh_equipment_eh_equipment_status {
"Available" = 100000000,
"In Use" = 100000001,
"Under Repair" = 100000002,
"Retired" = 100000003,
}
const enum eh_equipment_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum eh_equipment_statuscode {
"Active" = 1,
"Inactive" = 2,
}

export interface UxAgentDataApi extends BaseUxAgentDataApi<TableRegistrations, EnumRegistrations> {}

export interface GeneratedComponentProps {
    dataApi: UxAgentDataApi;
}

