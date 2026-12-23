---
title: {{ .Title }}
{{- with .Description }}
description: {{ . }}
{{- end }}
{{- with .Slug }}
slug: {{ . }}
{{- end }}
{{- with .Lastmod }}
lastmod: {{ .Format "2006-01-02" }}
{{- end }}
{{- with .Param "tags" }}
tags:
{{- range . }}
- "{{ . }}"
{{- end }}
{{- end }}
---
{{ .RawContent }}
