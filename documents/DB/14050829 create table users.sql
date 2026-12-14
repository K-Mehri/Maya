CREATE TABLE "public"."users" (
  "user_id" uuid NOT NULL DEFAULT gen_random_uuid(),
  "username" varchar(63) NOT NULL,
  "password" varchar(255) NOT NULL,
  "email" varchar(255) NOT NULL,
  "avatar_address" varchar(255),
  "signup_date" timestamptz NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("user_id")
)
;