-- ============================================================================
-- Sellio · Tablas base (proyecto nuevo)
-- ----------------------------------------------------------------------------
-- Crea el enum y las cinco tablas originales que 0001–0005 dan por existentes.
-- Generado con `drizzle-kit export` a partir de src/lib/drizzle/schema.ts tal
-- como estaba justo antes de 0004; las columnas y tablas posteriores las agregan
-- 0004 y 0005.
--
-- Solo hace falta en una base VACÍA. En una base existente no cambia nada: las
-- tablas ya están (IF NOT EXISTS).
--
-- IMPORTANTE: estas tablas nacen SIN RLS. Aplicar 0001 inmediatamente después.
--
-- Cómo aplicar: Supabase Dashboard → SQL Editor → pegar → Run. Idempotente.
-- ============================================================================

do $$ begin
  create type public.reward_type as enum ('free_product', 'discount_percent', 'two_for_one', 'custom');
exception
  when duplicate_object then null;
end $$;

CREATE TABLE IF NOT EXISTS "public"."customers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"phone" text NOT NULL,
	"name" text,
	"email" text,
	"auth_user_id" uuid,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "public"."loyalty_cards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"customer_id" uuid NOT NULL,
	"program_id" uuid NOT NULL,
	"current_stamps" integer DEFAULT 0 NOT NULL,
	"total_redeemed" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "public"."loyalty_programs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"stamps_required" integer DEFAULT 10 NOT NULL,
	"reward_type" "public"."reward_type" DEFAULT 'custom' NOT NULL,
	"reward_description" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "public"."stamp_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"card_id" uuid NOT NULL,
	"customer_id" uuid NOT NULL,
	"registered_by_id" uuid NOT NULL,
	"event_type" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "public"."tenants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"logo_url" text,
	"owner_id" uuid NOT NULL,
	"collect_customer_data" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "tenants_slug_unique" UNIQUE("slug")
);
