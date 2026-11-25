using System.ComponentModel.DataAnnotations;
using TicketSystem.Api.Enums;

namespace TicketSystem.Api.DTOs;

public class UpdateTicketStatusDto
{
    [Required(ErrorMessage = "Status is required.")]
    [EnumDataType(typeof(TicketStatus),
        ErrorMessage = "Invalid status.")]
    public TicketStatus? Status { get; set; }
}