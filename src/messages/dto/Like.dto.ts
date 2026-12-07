import { IsInt } from "class-validator";

export class LikeDto{
    @IsInt()
    user_id: number
}