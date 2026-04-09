from django.contrib.admin.widgets import AdminFileWidget
from django.utils.safestring import mark_safe

class AdminImageWidget(AdminFileWidget):
    template_with_initial = (
        '%(initial_text)s: %(initial)s %(clear_template)s<br />%(input_text)s: %(input)s'
    )

    def render(self, name, value, attrs=None, renderer=None):
        html = super().render(name, value, attrs, renderer)

        preview_html = ""
        if value and hasattr(value, "url"):
            preview_html = f"""
                <div style="margin:5px 0;">
                    <img id="preview_{name}" src="{value.url}" 
                         width="120" height="120" 
                         style="object-fit:cover; border-radius:10px;" />
                </div>
            """
        else:
            preview_html = f"""
                <div style="margin:5px 0;">
                    <img id="preview_{name}" src="" 
                         width="120" height="120" 
                         style="object-fit:cover; border-radius:10px; display:none;" />
                </div>
            """

        script = f"""
            <script>
            document.addEventListener("DOMContentLoaded", function() {{
                const input = document.getElementById("id_{name}");
                const preview = document.getElementById("preview_{name}");
                if (input) {{
                    input.addEventListener("change", function(e) {{
                        const file = e.target.files[0];
                        if (file) {{
                            const reader = new FileReader();
                            reader.onload = function(evt) {{
                                preview.src = evt.target.result;
                                preview.style.display = "block";
                            }};
                            reader.readAsDataURL(file);
                        }}
                    }});
                }}
            }});
            </script>
        """

        return mark_safe(preview_html + html + script)
