from django.contrib import admin
from .models import Mesa, Reserva

@admin.register(Mesa)
class MesaAdmin(admin.ModelAdmin):
    list_display = ['numero', 'capacidad']
    list_filter = ['capacidad']
    search_fields = ['numero']
    ordering = ['numero']


@admin.register(Reserva)
class ReservaAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'telefono', 'fecha_reserva', 'hora', 'cantidad_personas', 'estado', 'mesa']
    list_filter = ['estado', 'fecha_reserva', 'mesa']
    search_fields = ['nombre', 'telefono']
    date_hierarchy = 'fecha_reserva'
    ordering = ['fecha_reserva', 'hora']
    
    fieldsets = (
        ('Información del Cliente', {
            'fields': ('nombre', 'telefono')
        }),
        ('Detalles de la Reserva', {
            'fields': ('fecha_reserva', 'hora', 'cantidad_personas', 'mesa')
        }),
        ('Estado y Observaciones', {
            'fields': ('estado', 'observacion')
        }),
    )