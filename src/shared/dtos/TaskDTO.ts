export interface CreateTaskDTO
{
	TSK_USER_ID: string;
	TSK_TITLE: string;
	TSK_DESCRIPTION?: string;
}

export interface UpdateTaskDTO
{
	TSK_ID: string;
	TSK_TITLE?: string;
	TSK_DESCRIPTION?: string;
}