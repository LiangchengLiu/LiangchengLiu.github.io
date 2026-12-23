---
layout: page
title: Awards
permalink: /awards/
nav: true
nav_order: 3
---

{% assign honors = site.data.cv | where: "title", "Honors & Awards" | first %}
{% assign groups = honors.contents | group_by: "year" %}
<div class="publications awards">
  {% for group in groups %}
    <h2 class="bibliography">{{ group.name | default: "Other" }}</h2>
    <ol class="bibliography">
      {% for award in group.items %}
        <li>
          <div class="row">
            <div class="col col-sm-2 abbr">
              <abbr class="badge rounded w-100">{{ award.institution }}</abbr>
            </div>
            <div class="col-sm-7">
              <div class="title">{{ award.title }}</div>
              {% for detail in award.description %}
                <div class="periodical"><em>{{ detail }}</em></div>
              {% endfor %}
            </div>
          </div>
        </li>
      {% endfor %}
    </ol>
  {% endfor %}
</div>
