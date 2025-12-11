from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Mesa(models.Model):
    numero = models.IntegerField(unique=True, verbose_name="Número de Mesa")
    capacidad = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(15)],
        verbose_name="Capacidad de Personas"
    )

    class Meta:
        verbose_name = "Mesa"
        verbose_name_plural = "Mesas"
        ordering = ['numero']

    def __str__(self):
        return f"Mesa {self.numero} (Cap: {self.capacidad})"


class Reserva(models.Model):
    ESTADO_CHOICES = [
        ('RESERVADO', 'Reservado'),
        ('COMPLETADA', 'Completada'),
        ('ANULADA', 'Anulada'),
        ('NO_ASISTEN', 'No Asisten'),
    ]

    nombre = models.CharField(max_length=200, verbose_name="Nombre del Cliente")
    telefono = models.CharField(max_length=20, verbose_name="Teléfono")
    fecha_reserva = models.DateField(verbose_name="Fecha de Reserva")
    hora = models.TimeField(verbose_name="Hora")
    cantidad_personas = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(15)],
        verbose_name="Cantidad de Personas"
    )
    estado = models.CharField(
        max_length=20,
        choices=ESTADO_CHOICES,
        default='RESERVADO',
        verbose_name="Estado"
    )
    mesa = models.ForeignKey(
        Mesa,
        on_delete=models.CASCADE,
        verbose_name="Mesa Asignada"
    )
    observacion = models.TextField(
        blank=True,
        null=True,
        verbose_name="Observaciones"
    )
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Reserva"
        verbose_name_plural = "Reservas"
        ordering = ['fecha_reserva', 'hora']

    def __str__(self):
        return f"Reserva de {self.nombre} - {self.fecha_reserva} {self.hora}"