import { IsInt, IsString } from "class-validator"

export class newMessageDto{
    @IsInt()
    sender_id: number
    @IsString()
    content: string
}