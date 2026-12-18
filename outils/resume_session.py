"""Résumé d'une trace `claude -p --output-format stream-json --verbose` (métadonnées d'un essai).

Usage : python -X utf8 outils/resume_session.py <trace.jsonl>
Affiche : contrôle de démarrage (modèle, skills, MCP), outils utilisés, commandes, refus, questions, durée, tokens, coût.
"""
import collections, json, sys

outils, refus, questions, fin = collections.Counter(), [], [], ""
for ligne in open(sys.argv[1], encoding="utf-8"):
    d = json.loads(ligne)
    if d.get("subtype") == "init":
        print(f"init : modèle={d['model']} cwd={d['cwd']} version={d.get('claude_code_version')}")
        print(f"  skills ({len(d['skills'])}) : {', '.join(d['skills'])}")
        print(f"  plugins : {[p['name'] for p in d['plugins']]} ; mcp : {d['mcp_servers']}")
    elif d.get("type") == "assistant":
        for c in d["message"]["content"]:
            if c["type"] == "tool_use":
                outils[c["name"]] += 1
                if c["name"] in ("Bash", "PowerShell"):
                    print("  CMD", c["input"].get("command", "").replace("\n", " ")[:140])
                if c["name"] == "AskUserQuestion":
                    questions.append(c["input"])
    elif d.get("type") == "user" and isinstance(d["message"].get("content"), list):
        for c in d["message"]["content"]:
            if c.get("type") == "tool_result" and c.get("is_error"):
                texte = str(c.get("content"))
                if "approval" in texte or "permission" in texte.lower():
                    refus.append(texte[:110].replace("\n", " "))
    elif d.get("type") == "result":
        u = d["usage"]
        print(f"résultat : {d['subtype']} ; tours={d.get('num_turns')} ; durée={d['duration_ms']} ms ; api={d['duration_api_ms']} ms")
        print(f"  tokens : entrée={u['input_tokens']} écriture_cache={u['cache_creation_input_tokens']} "
              f"lecture_cache={u['cache_read_input_tokens']} sortie={u['output_tokens']} "
              f"(réflexion={u.get('output_tokens_details', {}).get('thinking_tokens')})")
        print(f"  modèles : {list(d.get('modelUsage', {}))} ; coût indiqué : {d.get('total_cost_usd')} $")
        fin = d.get("result") or ""
print(f"outils : {dict(outils)}")
print(f"refus de permission ({len(refus)}) :", *refus, sep="\n  ")
print(f"questions posées : {questions or 'aucune'}")
print("message final (début) :", fin[:600])
