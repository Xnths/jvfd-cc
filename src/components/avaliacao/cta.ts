import { AVALIACAO_ANALYTICS_KEY, AVALIACAO_WHATSAPP_MESSAGE } from "@/content/avaliacao-cta";
import { contentFromApi } from "@/lib/api";
import { getTreatmentBySlug } from "@/lib/queries";

/** WhatsApp text and analytics key of the avaliação service row (fallback: the code constants), for its subpages. */
export async function avaliacaoCta() {
    const svc = contentFromApi() ? (await getTreatmentBySlug("avaliacao-neuropsicologica").catch(() => null))?.service : undefined;
    return {
        message: svc?.whatsappMessage || AVALIACAO_WHATSAPP_MESSAGE,
        source: svc?.analyticsKey || AVALIACAO_ANALYTICS_KEY,
    };
}
