// ESPN distinguishes headed and other goal finishes with a `goal---` subtype.
export function isConfirmedGoalType(kind:string){
 return /^(?:goal(?:---[a-z-]+)?|own-goal|penalty---scored|penalty-scored)$/.test(kind)&&!/(?:disallow|cancel|overturn|offside|miss|saved|no-goal)/.test(kind);
}
