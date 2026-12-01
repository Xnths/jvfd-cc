#!/bin/bash
# Post-deploy checks through the real entry point (nginx), from the Docker network.
set -uo pipefail
base="${SMOKE_BASE:-http://clinic-nginx}"
fail=0
check() { # name path expected-status
    local code; code=$(docker run --rm --network cloudflare-net curlimages/curl -s -o /dev/null -w '%{http_code}' -H 'Host: psicologojoaofernandes.com' "$base$2")
    if [ "$code" = "$3" ]; then echo "ok   $1 ($code)"; else echo "FAIL $1: got $code, want $3"; fail=1; fi
}
check "home"                 /                              200
check "blog"                 /blog                          200
check "sitemap"              /sitemap.xml                   200
check "robots"               /robots.txt                    200
check "llms.txt"             /llms.txt                      200
check "llms-full.txt"        /llms-full.txt                 200
check "markdown twin"        /avaliacao-neuropsicologica.md 200
check "avaliação condition"  /avaliacao-neuropsicologica/tdah 200
check "avaliação audience"   /avaliacao-neuropsicologica/tdah-adulto 200
check "reembolso guide"      /reembolso/bradesco-saude      200
check "reembolso twin"       /reembolso/bradesco-saude.md   200
check "avaliação dúvida"     /avaliacao-neuropsicologica/duvidas/medico-pediu-um-teste-especifico 200
check "dúvida twin"          /avaliacao-neuropsicologica/duvidas/tenho-medo-do-resultado.md 200
check "merged question"      /perguntas/o-que-e-avaliacao-neuropsicologica 308
check "unknown condition"    /avaliacao-neuropsicologica/xyz 404
check "glossary"             /glossario                     200
check "questions"            /perguntas                     200
check "auth health"          /auth/denied                   403
check "jwks"                 /.well-known/jwks.json         200
check "internal jobs hidden" /api/v1/internal/jobs/x        404
check "token hidden"         /auth/token                    404
check "revalidate hidden"    /internal/revalidate           404
check "admin needs login"    /admin                         307
exit $fail
