import { SITE_URL } from '@/content/clinic'
import { tutoring } from '@/content/tutoring'
import {
    getAnsweredQuestions,
    getGlossary,
    getGlossaryTerm,
    getPostBySlug,
    getProfileBySlug,
    getProfiles,
    getPublishedPosts,
    getTreatmentBySlug,
} from '@/lib/queries'
import { getCondition } from '@/content/avaliacoes'
import { getOperadora } from '@/content/reembolso'
import { getDuvida } from '@/content/avaliacao-duvidas'
import {
    blogIndexMarkdown,
    conditionMarkdown,
    glossaryIndexMarkdown,
    glossaryTermMarkdown,
    homeMarkdown,
    postMarkdown,
    presencialMarkdown,
    profileDocMarkdown,
    profilesIndexMarkdown,
    reembolsoIndexMarkdown,
    reembolsoMarkdown,
    duvidaMarkdown,
    duvidasIndexMarkdown,
    questionMarkdown,
    questionsIndexMarkdown,
    treatmentMarkdown,
    tutoringMarkdown,
} from '@/lib/markdown'
import { publicCacheHeaders } from '@/lib/http'

export const dynamic = 'force-dynamic'

// Markdown twin of the public content pages. src/proxy.ts rewrites "/page.md" and
// Accept: text/markdown requests here.
export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
    const { path = [] } = await params
    const key = path.join('/')
    let body: string | null = null

    if (key === '') body = homeMarkdown(await getPublishedPosts().catch(() => []))
    else if (key === 'blog') body = blogIndexMarkdown(await getPublishedPosts().catch(() => []))
    else if (key === 'presencial') body = presencialMarkdown()
    else if (`/${key}` === tutoring.path) body = tutoringMarkdown()
    else if (key === 'glossario') body = glossaryIndexMarkdown(await getGlossary().catch(() => []))
    else if (key === 'perguntas') body = questionsIndexMarkdown(await getAnsweredQuestions().catch(() => []))
    else if (key === 'reembolso') body = reembolsoIndexMarkdown()
    else if (key === 'sobre') body = profilesIndexMarkdown(await getProfiles().catch(() => []))
    else if (path[0] === 'blog' && path.length === 2) {
        const post = await getPostBySlug(path[1]).catch(() => null)
        if (post) body = postMarkdown(post)
    } else if (path[0] === 'glossario' && path.length === 2) {
        const term = await getGlossaryTerm(path[1]).catch(() => null)
        if (term) body = glossaryTermMarkdown(term)
    } else if (path[0] === 'perguntas' && path.length === 2) {
        const question = (await getAnsweredQuestions().catch(() => [])).find((q) => q.slug === path[1])
        if (question) body = questionMarkdown(question)
    } else if (path[0] === 'sobre' && path.length === 2) {
        const profile = await getProfileBySlug(path[1]).catch(() => null)
        if (profile) body = profileDocMarkdown(profile)
    } else if (path[0] === 'reembolso' && path.length === 2) {
        const o = getOperadora(path[1])
        if (o) body = reembolsoMarkdown(o)
    } else if (key === 'avaliacao-neuropsicologica/duvidas') {
        body = duvidasIndexMarkdown()
    } else if (path[0] === 'avaliacao-neuropsicologica' && path[1] === 'duvidas' && path.length === 3) {
        const d = getDuvida(path[2])
        if (d) body = duvidaMarkdown(d)
    } else if (path[0] === 'avaliacao-neuropsicologica' && path.length === 2) {
        const condition = getCondition(path[1])
        if (condition) body = conditionMarkdown(condition)
    } else if (path.length === 1) {
        const t = await getTreatmentBySlug(path[0]).catch(() => null)
        if (t) body = treatmentMarkdown(t)
    }

    if (body === null) return new Response('Not found', { status: 404 })

    return new Response(body, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            Link: `<${SITE_URL}${key ? `/${key}` : ''}>; rel="canonical"`,
            Vary: 'Accept',
            ...publicCacheHeaders,
        },
    })
}
